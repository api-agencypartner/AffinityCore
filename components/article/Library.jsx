'use client';
import { useMemo, useState } from 'react';
import { postUrl } from '@/lib/site';
import { keep } from '@/lib/text';
import { TOPICS, month } from '@/lib/posts';

const FIRST = 14;

export default function Library({ posts }) {
  const [q, setQ] = useState('');
  const [topic, setTopic] = useState('all');
  const [sort, setSort] = useState('new');
  const [all, setAll] = useState(false);

  const found = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const list = posts.filter((p) => (topic === 'all' || p.topic === topic) && words.every((w) => `${p.title} ${TOPICS[p.topic]}`.toLowerCase().includes(w)));
    return sort === 'az' ? [...list].sort((a, b) => a.title.localeCompare(b.title)) : list;
  }, [posts, q, topic, sort]);

  // the motion script lets rows glide to their new places
  const go = (change) => (window.moveRows ? window.moveRows(change) : change());
  const count = (key) => (key === 'all' ? posts.length : posts.filter((p) => p.topic === key).length);
  const many = !q && topic === 'all' && !all;

  return (
    <section className="lb" id="top">
      <div className="lb-head">
        <h1>Healthcare data insights.</h1>
        <search>
          <label htmlFor="q">Search {posts.length} articles</label>
          <input id="q" type="search" value={q} placeholder="duplicates, Tableau, migration" autoComplete="off" onChange={(e) => setQ(e.target.value)} />
        </search>
      </div>
      <div className="lb-bar">
        <div role="group" aria-label="Topic">
          {[['all', 'All topics'], ...Object.entries(TOPICS)].map(([key, label]) => (
            <button key={key} type="button" aria-pressed={topic === key} onClick={() => go(() => setTopic(key))}>
              {label} <small>{count(key)}</small>
            </button>
          ))}
        </div>
        <button type="button" className="lb-sort" onClick={() => go(() => setSort(sort === 'new' ? 'az' : 'new'))}>
          Sorted: {sort === 'new' ? 'newest first' : 'A to Z'}
        </button>
      </div>
      <p className="hide" role="status">
        {found.length} articles found
      </p>
      <div className="lb-main">
        <ol className="lb-list">
          {found.map((p, i) => (
            <li key={p.slug} data-id={p.slug} data-topic={p.topic} hidden={many && i >= FIRST}>
              <a href={postUrl(p.slug)}>
                <h2 data-plain="">{keep(p.title)}</h2>
                <span>{TOPICS[p.topic]}</span>
                <span>{p.minutes ? `${p.minutes} min read` : ''}</span>
                <time dateTime={p.date}>{month(p.date)}</time>
              </a>
            </li>
          ))}
        </ol>
        {!found.length && (
          <div className="lb-none">
            <p>No article matches “{q}”.</p>
            <button className="btn" type="button" onClick={() => { setQ(''); setTopic('all'); }}>
              Show all articles
            </button>
          </div>
        )}
        {many && (
          <button className="lb-more" type="button" onClick={() => setAll(true)}>
            Show all {posts.length} articles
          </button>
        )}
      </div>
      <div className="lb-cover" aria-hidden="true">
        <div data-own="" data-dots="t_papers" data-cover="" />
      </div>
    </section>
  );
}
