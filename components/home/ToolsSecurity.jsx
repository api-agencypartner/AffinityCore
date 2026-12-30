import { asset } from '@/lib/site';

export default function ToolsSecurity() {
  return (
    <section className="tc">
      <div className="tt">
        <h2>Tools we use.</h2>
        <p className="lead">We manage data and build dashboards in the platforms you already have.</p>
        <div className="tg">
          <div>
            <img src={asset('/img/powerbi.svg')} alt="" style={{width:"26px"}} />
            <span>Power BI</span>
          </div>
          <div>
            <img src={asset('/img/tableau.svg')} alt="Tableau" style={{width:"150px"}} />
          </div>
          <div>
            <img src={asset('/img/snowflake.svg')} alt="Snowflake" style={{width:"152px"}} />
          </div>
          <div>
            <img src={asset('/img/oracle.svg')} alt="Oracle" style={{width:"140px"}} />
          </div>
          <div>
            <img src={asset('/img/salesforce.svg')} alt="Salesforce" style={{width:"82px"}} />
          </div>
          <div>
            <img src={asset('/img/looker.svg')} alt="" style={{width:"26px"}} />
            <span>Looker</span>
          </div>
          <div>
            <img src={asset('/img/gcp.svg')} alt="" style={{width:"36px"}} />
            <span>Google Cloud</span>
          </div>
          <div>
            <img src={asset('/img/redshift.svg')} alt="" style={{width:"30px"}} />
            <span>Redshift</span>
          </div>
        </div>
      </div>
      <div className="tr2">
        <h2>Data security and compliance.</h2>
        <p className="lead">We protect healthcare data at every step of our work.</p>
        <a href="https://app.accountablehq.com/trust/affinitycore-consulting">
          <img src={asset('/img/hipaa.png')} alt="HIPAA Compliant seal, powered by Accountable" width="92" />
          <span>
            <b>HIPAA compliant</b>
            See our live trust page on Accountable
          </span>
        </a>
        <div>
          <img src={asset('/img/cdmp.png')} alt="CDMP, Certified Data Management Professional" width="92" />
          <span>
            <b>Certified data management</b>
            The recognized credential for data managers
          </span>
        </div>
        <div>
          <i className="lk">
            <svg viewBox="0 0 17 19" width="58" height="65" fill="#0a14ff" aria-hidden="true">
              <path d="M7.20 0.20h0.60v0.60h-0.60zM8.19 0.19h0.62v0.62h-0.62zM9.19 0.19h0.63v0.63h-0.63zM5.21 1.21h0.59v0.59h-0.59zM6.20 1.20h0.60v0.60h-0.60zM7.19 1.19h0.62v0.62h-0.62zM8.19 1.19h0.63v0.63h-0.63zM9.18 1.18h0.64v0.64h-0.64zM10.17 1.17h0.66v0.66h-0.66zM11.16 1.16h0.67v0.67h-0.67zM4.21 2.21h0.59v0.59h-0.59zM5.20 2.20h0.60v0.60h-0.60zM6.19 2.19h0.61v0.61h-0.61zM7.19 2.19h0.63v0.63h-0.63zM8.18 2.18h0.64v0.64h-0.64zM9.17 2.17h0.66v0.66h-0.66zM10.16 2.16h0.67v0.67h-0.67zM11.16 2.16h0.69v0.69h-0.69zM12.15 2.15h0.70v0.70h-0.70zM3.21 3.21h0.59v0.59h-0.59zM4.20 3.20h0.60v0.60h-0.60zM5.19 3.19h0.61v0.61h-0.61zM6.19 3.19h0.63v0.63h-0.63zM10.16 3.16h0.69v0.69h-0.69zM11.15 3.15h0.70v0.70h-0.70zM12.14 3.14h0.72v0.72h-0.72zM13.14 3.14h0.73v0.73h-0.73zM3.20 4.20h0.60v0.60h-0.60zM4.19 4.19h0.61v0.61h-0.61zM5.19 4.19h0.63v0.63h-0.63zM11.14 4.14h0.71v0.71h-0.71zM12.14 4.14h0.73v0.73h-0.73zM13.13 4.13h0.74v0.74h-0.74zM2.20 5.20h0.60v0.60h-0.60zM3.19 5.19h0.61v0.61h-0.61zM4.19 5.19h0.63v0.63h-0.63zM12.13 5.13h0.74v0.74h-0.74zM13.12 5.12h0.76v0.76h-0.76zM14.11 5.11h0.77v0.77h-0.77zM2.19 6.19h0.61v0.61h-0.61zM3.19 6.19h0.63v0.63h-0.63zM4.18 6.18h0.64v0.64h-0.64zM12.12 6.12h0.76v0.76h-0.76zM13.11 6.11h0.77v0.77h-0.77zM14.11 6.11h0.79v0.79h-0.79zM2.19 7.19h0.63v0.63h-0.63zM3.18 7.18h0.64v0.64h-0.64zM4.17 7.17h0.66v0.66h-0.66zM12.11 7.11h0.77v0.77h-0.77zM13.11 7.11h0.79v0.79h-0.79zM14.10 7.10h0.80v0.80h-0.80zM0.19 8.19h0.61v0.61h-0.61zM1.19 8.19h0.63v0.63h-0.63zM2.18 8.18h0.64v0.64h-0.64zM3.17 8.17h0.66v0.66h-0.66zM4.17 8.17h0.67v0.67h-0.67zM5.16 8.16h0.68v0.68h-0.68zM6.15 8.15h0.70v0.70h-0.70zM7.14 8.14h0.71v0.71h-0.71zM8.14 8.14h0.73v0.73h-0.73zM9.13 8.13h0.74v0.74h-0.74zM10.12 8.12h0.76v0.76h-0.76zM11.11 8.11h0.77v0.77h-0.77zM12.11 8.11h0.79v0.79h-0.79zM13.10 8.10h0.80v0.80h-0.80zM14.09 8.09h0.81v0.81h-0.81zM15.09 8.09h0.83v0.83h-0.83zM16.08 8.08h0.84v0.84h-0.84zM0.19 9.19h0.63v0.63h-0.63zM1.18 9.18h0.64v0.64h-0.64zM2.17 9.17h0.65v0.65h-0.65zM3.17 9.17h0.67v0.67h-0.67zM4.16 9.16h0.68v0.68h-0.68zM5.15 9.15h0.70v0.70h-0.70zM6.14 9.14h0.71v0.71h-0.71zM7.14 9.14h0.73v0.73h-0.73zM8.13 9.13h0.74v0.74h-0.74zM9.12 9.12h0.76v0.76h-0.76zM10.11 9.11h0.77v0.77h-0.77zM11.11 9.11h0.78v0.78h-0.78zM12.10 9.10h0.80v0.80h-0.80zM13.09 9.09h0.81v0.81h-0.81zM14.09 9.09h0.83v0.83h-0.83zM15.08 9.08h0.84v0.84h-0.84zM16.07 9.07h0.86v0.86h-0.86zM0.18 10.18h0.64v0.64h-0.64zM1.17 10.17h0.65v0.65h-0.65zM2.17 10.17h0.67v0.67h-0.67zM3.16 10.16h0.68v0.68h-0.68zM4.15 10.15h0.70v0.70h-0.70zM5.14 10.14h0.71v0.71h-0.71zM6.14 10.14h0.73v0.73h-0.73zM7.13 10.13h0.74v0.74h-0.74zM8.12 10.12h0.76v0.76h-0.76zM9.12 10.12h0.77v0.77h-0.77zM10.11 10.11h0.78v0.78h-0.78zM11.10 10.10h0.80v0.80h-0.80zM12.09 10.09h0.81v0.81h-0.81zM13.09 10.09h0.83v0.83h-0.83zM14.08 10.08h0.84v0.84h-0.84zM15.07 10.07h0.86v0.86h-0.86zM16.06 10.06h0.87v0.87h-0.87zM0.17 11.17h0.65v0.65h-0.65zM1.17 11.17h0.67v0.67h-0.67zM2.16 11.16h0.68v0.68h-0.68zM3.15 11.15h0.70v0.70h-0.70zM4.14 11.14h0.71v0.71h-0.71zM5.14 11.14h0.73v0.73h-0.73zM6.13 11.13h0.74v0.74h-0.74zM10.10 11.10h0.80v0.80h-0.80zM11.09 11.09h0.81v0.81h-0.81zM12.09 11.09h0.83v0.83h-0.83zM13.08 11.08h0.84v0.84h-0.84zM14.07 11.07h0.86v0.86h-0.86zM15.06 11.06h0.87v0.87h-0.87zM16.06 11.06h0.89v0.89h-0.89zM0.17 12.17h0.67v0.67h-0.67zM1.16 12.16h0.68v0.68h-0.68zM2.15 12.15h0.70v0.70h-0.70zM3.14 12.14h0.71v0.71h-0.71zM4.14 12.14h0.73v0.73h-0.73zM5.13 12.13h0.74v0.74h-0.74zM6.12 12.12h0.75v0.75h-0.75zM10.09 12.09h0.81v0.81h-0.81zM11.09 12.09h0.83v0.83h-0.83zM12.08 12.08h0.84v0.84h-0.84zM13.07 12.07h0.86v0.86h-0.86zM14.06 12.06h0.87v0.87h-0.87zM15.06 12.06h0.88v0.88h-0.88zM16.05 12.05h0.90v0.90h-0.90zM0.16 13.16h0.68v0.68h-0.68zM1.15 13.15h0.70v0.70h-0.70zM2.14 13.14h0.71v0.71h-0.71zM3.14 13.14h0.73v0.73h-0.73zM4.13 13.13h0.74v0.74h-0.74zM5.12 13.12h0.75v0.75h-0.75zM6.12 13.12h0.77v0.77h-0.77zM10.09 13.09h0.83v0.83h-0.83zM11.08 13.08h0.84v0.84h-0.84zM12.07 13.07h0.86v0.86h-0.86zM13.07 13.07h0.87v0.87h-0.87zM14.06 13.06h0.88v0.88h-0.88zM15.05 13.05h0.90v0.90h-0.90zM16.04 13.04h0.91v0.91h-0.91zM0.15 14.15h0.70v0.70h-0.70zM1.14 14.14h0.71v0.71h-0.71zM2.14 14.14h0.72v0.72h-0.72zM3.13 14.13h0.74v0.74h-0.74zM4.12 14.12h0.75v0.75h-0.75zM5.12 14.12h0.77v0.77h-0.77zM6.11 14.11h0.78v0.78h-0.78zM7.10 14.10h0.80v0.80h-0.80zM9.09 14.09h0.83v0.83h-0.83zM10.08 14.08h0.84v0.84h-0.84zM11.07 14.07h0.85v0.85h-0.85zM12.07 14.07h0.87v0.87h-0.87zM13.06 14.06h0.88v0.88h-0.88zM14.05 14.05h0.90v0.90h-0.90zM15.04 14.04h0.91v0.91h-0.91zM16.04 14.04h0.92v0.92h-0.92zM0.15 15.14h0.71v0.71h-0.71zM1.14 15.14h0.72v0.72h-0.72zM2.13 15.13h0.74v0.74h-0.74zM3.12 15.12h0.75v0.75h-0.75zM4.12 15.12h0.77v0.77h-0.77zM5.11 15.11h0.78v0.78h-0.78zM6.10 15.10h0.80v0.80h-0.80zM7.09 15.09h0.81v0.81h-0.81zM9.08 15.08h0.84v0.84h-0.84zM10.07 15.07h0.85v0.85h-0.85zM11.07 15.07h0.87v0.87h-0.87zM12.06 15.06h0.88v0.88h-0.88zM13.05 15.05h0.90v0.90h-0.90zM14.04 15.04h0.91v0.91h-0.91zM15.04 15.04h0.92v0.92h-0.92zM16.04 15.04h0.92v0.92h-0.92zM0.14 16.14h0.72v0.72h-0.72zM1.13 16.13h0.74v0.74h-0.74zM2.12 16.12h0.75v0.75h-0.75zM3.12 16.12h0.77v0.77h-0.77zM4.11 16.11h0.78v0.78h-0.78zM5.10 16.10h0.80v0.80h-0.80zM6.09 16.09h0.81v0.81h-0.81zM7.09 16.09h0.83v0.83h-0.83zM8.08 16.08h0.84v0.84h-0.84zM9.07 16.07h0.85v0.85h-0.85zM10.07 16.07h0.87v0.87h-0.87zM11.06 16.06h0.88v0.88h-0.88zM12.05 16.05h0.90v0.90h-0.90zM13.04 16.04h0.91v0.91h-0.91zM14.04 16.04h0.92v0.92h-0.92zM15.04 16.04h0.92v0.92h-0.92zM16.04 16.04h0.92v0.92h-0.92zM0.13 17.13h0.74v0.74h-0.74zM1.12 17.12h0.75v0.75h-0.75zM2.12 17.12h0.77v0.77h-0.77zM3.11 17.11h0.78v0.78h-0.78zM4.10 17.10h0.80v0.80h-0.80zM5.09 17.09h0.81v0.81h-0.81zM6.09 17.09h0.82v0.82h-0.82zM7.08 17.08h0.84v0.84h-0.84zM8.07 17.07h0.85v0.85h-0.85zM9.07 17.07h0.87v0.87h-0.87zM10.06 17.06h0.88v0.88h-0.88zM11.05 17.05h0.90v0.90h-0.90zM12.04 17.04h0.91v0.91h-0.91zM13.04 17.04h0.92v0.92h-0.92zM14.04 17.04h0.92v0.92h-0.92zM15.04 17.04h0.92v0.92h-0.92zM16.04 17.04h0.92v0.92h-0.92zM0.12 18.12h0.75v0.75h-0.75zM1.12 18.12h0.77v0.77h-0.77zM2.11 18.11h0.78v0.78h-0.78zM3.10 18.10h0.80v0.80h-0.80zM4.10 18.10h0.81v0.81h-0.81zM5.09 18.09h0.82v0.82h-0.82zM6.08 18.08h0.84v0.84h-0.84zM7.07 18.07h0.85v0.85h-0.85zM8.07 18.07h0.87v0.87h-0.87zM9.06 18.06h0.88v0.88h-0.88zM10.05 18.05h0.90v0.90h-0.90zM11.04 18.04h0.91v0.91h-0.91zM12.04 18.04h0.92v0.92h-0.92zM13.04 18.04h0.92v0.92h-0.92zM14.04 18.04h0.92v0.92h-0.92zM15.04 18.04h0.92v0.92h-0.92zM16.04 18.04h0.92v0.92h-0.92z" />
            </svg>
          </i>
          <span>
            <b>Controlled access</b>
            Encryption, monitoring and access controls on the data we handle
          </span>
        </div>
      </div>
    </section>
  );
}
