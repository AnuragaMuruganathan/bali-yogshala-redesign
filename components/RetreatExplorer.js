'use client';

import { useRef, useState } from 'react';
import { retreats } from '@/data/site';
import SiteImage from './SiteImage';
import LinkButton from './LinkButton';

export default function RetreatExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const retreat = retreats[active];

  function onKeyDown(event, index) {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const direction = ['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : -1;
    const next = (index + direction + retreats.length) % retreats.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="retreat-explorer">
      <div className="retreat-switch" role="tablist" aria-label="Choose a yoga retreat">
        {retreats.map((item, index) => (
          <button
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls="retreat-panel"
            id={`retreat-tab-${index}`}
            tabIndex={active === index ? 0 : -1}
            className={active === index ? 'is-active' : ''}
            onClick={() => setActive(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
            ref={(node) => { tabs.current[index] = node; }}
            key={item.id}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div
        className="retreat-panel"
        id="retreat-panel"
        role="tabpanel"
        aria-labelledby={`retreat-tab-${active}`}
        key={retreat.id}
      >
        <div className="retreat-photo">
          <SiteImage name={retreat.image} alt={retreat.title} />
        </div>
        <div className="retreat-copy">
          <h2>{retreat.title}</h2>
          <p>{retreat.summary}</p>
          <ul className="check-list">
            {retreat.details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
          <div className="retreat-price-grid">
            <div>
              <strong>Shared room</strong>
              <span>{retreat.sharedEarly} early bird</span>
              <span>{retreat.sharedStandard} standard</span>
            </div>
            <div>
              <strong>Private room</strong>
              <span>{retreat.privateEarly} early bird</span>
              <span>{retreat.privateStandard} standard</span>
            </div>
          </div>
          <LinkButton href={`/apply?program=${retreat.id}`}>Enquire about this retreat</LinkButton>
        </div>
      </div>
    </div>
  );
}
