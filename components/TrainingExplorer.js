'use client';

import { useRef, useState } from 'react';
import { courses } from '@/data/site';
import SiteImage from './SiteImage';
import LinkButton from './LinkButton';

export default function TrainingExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const course = courses[active];

  function onKeyDown(event, index) {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    const direction = ['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : -1;
    const next = (index + direction + courses.length) % courses.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="training-explorer" data-reveal>
      <div className="training-list" role="tablist" aria-label="Yoga teacher training courses" aria-orientation="vertical">
        {courses.map((item, index) => (
          <button
            type="button"
            role="tab"
            id={`training-tab-${index}`}
            aria-controls="training-panel"
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            className={`training-tab ${active === index ? 'is-active' : ''}`}
            key={item.slug}
            ref={(node) => { tabs.current[index] = node; }}
            onClick={() => setActive(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            <span className="training-tab-title">{item.shortName}</span>
            <span>{item.level}</span>
            <span>{item.duration}</span>
          </button>
        ))}
      </div>
      <div
        className="training-panel"
        id="training-panel"
        role="tabpanel"
        aria-labelledby={`training-tab-${active}`}
        key={course.slug}
      >
        <SiteImage
          name={course.image}
          alt={`${course.shortName} yoga teacher training at Bali Yogshala`}
          sizes="(max-width: 760px) 100vw, 48vw"
        />
        <div className="training-panel-copy">
          <h3>{course.title}</h3>
          <p>{course.summary}</p>
          <div className="training-panel-bottom">
            <span>{course.shared.startsWith('$') ? `Shared room from ${course.shared}` : `Shared room: ${course.shared.toLowerCase()}`}</span>
            <LinkButton href={`/teacher-training/${course.slug}`} variant="light">View course</LinkButton>
          </div>
        </div>
      </div>
    </div>
  );
}
