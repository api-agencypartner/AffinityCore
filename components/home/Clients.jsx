import { asset } from '@/lib/site';
import { BdLogo, EdwardsLogo } from './logos';

export default function Clients() {
  return (
    <section className="cl" aria-label="Clients">
      <p>Trusted by healthcare and MedTech teams</p>
      <div>
        <BdLogo />
      </div>
      <div>
        <EdwardsLogo />
      </div>
      <a href="https://app.accountablehq.com/trust/affinitycore-consulting">
        <img src={asset('/img/hipaa.png')} alt="" width="58" />
        <span>
          HIPAA
          <br />
          Compliant
        </span>
      </a>
    </section>
  );
}
