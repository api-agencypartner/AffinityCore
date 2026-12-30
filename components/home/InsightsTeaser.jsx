import { url, postUrl } from '@/lib/site';
import Arrow from '@/components/Arrow';

export default function InsightsTeaser() {
  return (
    <section className="is" id="insights">
      <div className="wk">
        <h2>Insights</h2>
        <a className="tl" href={url('blog')}>
          See all insights
          <Arrow />
        </a>
      </div>
      <div className="ig">
        <a className="ic b" href={postUrl('data-analytics-outsourcing-vs-in-house-team')}>
          <div className="thb" data-dots="t_control" data-cover="" />
          <p>Data analytics</p>
          <h3>Data analytics outsourcing vs in-house team: which is better?</h3>
          <span>
            Read article
            <Arrow />
          </span>
        </a>
        <a className="ic m" href={postUrl('choosing-a-data-analytics-service-for-your-business')}>
          <div className="thb" data-dots="t_papers" data-cover="" data-fg="#0a14ff" />
          <p>Data analytics, data visualization</p>
          <h3>How to choose a data analytics service for your business</h3>
          <span>
            Read article
            <Arrow />
          </span>
        </a>
        <a className="ic k" href={postUrl('healthcare-data-analytics-solutions-benefits')}>
          <div className="thb" data-dots="t_clip" data-cover="" />
          <p>Data analytics</p>
          <h3>Healthcare data analytics for reducing costs and improving patient care</h3>
          <span>
            Read article
            <Arrow />
          </span>
        </a>
      </div>
    </section>
  );
}
