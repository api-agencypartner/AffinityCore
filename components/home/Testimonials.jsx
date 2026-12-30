import { asset } from '@/lib/site';

export default function Testimonials() {
  return (
    <section className="vo" id="clients">
      <div className="vbg">
        <img className="on" src={asset('/img/edwards.jpg')} alt="Edwards Lifesciences sign in front of a glass building" width="1672" height="941" loading="lazy" />
        <img src={asset('/img/bd.jpg')} alt="BD sign on a white building" width="1672" height="941" loading="lazy" />
      </div>
      <div className="vc">
        <h2>What our clients say</h2>
        <div className="qs" aria-live="polite">
          <blockquote className="on">
            <p>
              “Their data management solutions ensured compliance with industry regulations while making patient information more accessible and structured.”
            </p>
          </blockquote>
          <blockquote className="">
            <p>
              “Their adaptability and ownership have freed us to focus on high-impact projects, making them true strategic partners in our success.”
            </p>
          </blockquote>
        </div>
        <div className="who">
          <button aria-pressed="true">
            <b>James R.</b>
            <span>Operations Manager</span>
          </button>
          <button aria-pressed="false">
            <b>Joshua Arnaldo</b>
            <span>Director, Global Data Operations</span>
          </button>
        </div>
      </div>
    </section>
  );
}
