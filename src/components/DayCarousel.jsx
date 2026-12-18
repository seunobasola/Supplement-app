'use client';

import { useId, useRef, useState } from 'react';

/**
 * The routine's three times of day, and which routine slots belong to each.
 * "With a main meal" suits lunch, and "around activity" depends on when someone trains,
 * so both sit under Afternoon with a tag that says so.
 */
const TIMES = [
  { id: 'morning', label: 'Morning', note: 'With or after breakfast', slots: ['morning'] },
  { id: 'afternoon', label: 'Afternoon', note: 'With lunch, your main meal or after training', slots: ['meal', 'activity'] },
  { id: 'night', label: 'Night', note: 'With dinner or before bed', slots: ['evening'] },
];

const SLOT_TAGS = {
  meal: 'With a main meal',
  activity: 'On training days',
};

const EMPTY = {
  morning: 'Nothing to take in the morning.',
  afternoon: 'Nothing to take in the afternoon.',
  night: 'Nothing to take at night.',
};

function TimeIcon({ time }) {
  const common = { width: 28, height: 28, viewBox: '0 0 28 28', 'aria-hidden': true, focusable: false };
  if (time === 'morning') {
    return (
      <svg {...common}>
        <path d="M4 20h20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M8 20a6 6 0 0 1 12 0" fill="currentColor" />
        <path d="M14 6v3M6.5 10.5l2 2M21.5 10.5l-2 2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (time === 'afternoon') {
    return (
      <svg {...common}>
        <circle cx="14" cy="14" r="5.5" fill="currentColor" />
        <path
          d="M14 2.5v3M14 22.5v3M2.5 14h3M22.5 14h3M5.9 5.9l2.1 2.1M20 20l2.1 2.1M5.9 22.1L8 20M20 8l2.1-2.1"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M18.5 4.5a9.5 9.5 0 1 0 5 14.5A8 8 0 0 1 18.5 4.5z" fill="currentColor" />
      <circle cx="7" cy="6" r="1.3" fill="currentColor" />
      <circle cx="11.5" cy="3.5" r="1" fill="currentColor" />
    </svg>
  );
}

/** A frame that shows one time of day at a time: Morning, Afternoon or Night. */
export default function DayCarousel({ items }) {
  const times = TIMES.map((t) => ({ ...t, items: items.filter((i) => t.slots.includes(i.slot)) }));
  const firstWithItems = Math.max(0, times.findIndex((t) => t.items.length));
  const [index, setIndex] = useState(firstWithItems);
  const tabRefs = useRef([]);
  const touchStart = useRef(null);
  const uid = useId();

  const go = (next, moveFocus = false) => {
    const i = (next + times.length) % times.length;
    setIndex(i);
    if (moveFocus) tabRefs.current[i]?.focus();
  };

  const onTabKeyDown = (event) => {
    const keys = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: times.length - 1 };
    if (event.key in keys) {
      event.preventDefault();
      go(keys[event.key], true);
    }
  };

  const onTouchStart = (event) => {
    touchStart.current = event.touches[0].clientX;
  };

  const onTouchEnd = (event) => {
    if (touchStart.current === null) return;
    const dx = event.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
  };

  const prev = times[(index - 1 + times.length) % times.length];
  const next = times[(index + 1) % times.length];

  return (
    <section className="day" aria-labelledby={`${uid}-heading`}>
      <h2 id={`${uid}-heading`}>Your day at a glance</h2>
      <p className="day__intro">
        Pick a time of day to see only what fits then. The full details for each supplement are further down.
      </p>

      <div className="day__frame">
        <div className="day__tabs" role="tablist" aria-label="Time of day">
          {times.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => (tabRefs.current[i] = el)}
              type="button"
              role="tab"
              id={`${uid}-tab-${t.id}`}
              aria-controls={`${uid}-panel-${t.id}`}
              aria-selected={i === index}
              tabIndex={i === index ? 0 : -1}
              className={`day__tab day__tab--${t.id}`}
              onClick={() => go(i)}
              onKeyDown={onTabKeyDown}
            >
              <TimeIcon time={t.id} />
              <span className="day__tab-label">{t.label}</span>
              <span className="day__tab-count">
                {t.items.length}
                <span className="visually-hidden"> {t.items.length === 1 ? 'supplement' : 'supplements'}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="day__viewport" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div className="day__track" style={{ '--day-index': index }}>
            {times.map((t, i) => (
              <div
                key={t.id}
                role="tabpanel"
                id={`${uid}-panel-${t.id}`}
                aria-labelledby={`${uid}-tab-${t.id}`}
                className={`day__panel day__panel--${t.id}`}
                inert={i !== index}
                tabIndex={i === index ? 0 : -1}
              >
                <p className="day__when">
                  <span className="day__icon">
                    <TimeIcon time={t.id} />
                  </span>
                  <span>
                    <span className="day__time">{t.label}</span>
                    <span className="day__note">{t.note}</span>
                  </span>
                </p>

                {t.items.length > 0 ? (
                  <ul className="day__list">
                    {t.items.map((item) => (
                      <li key={item.id} className="day__item">
                        <span className="day__name">{item.name}</span>
                        <span className="day__tags">
                          {SLOT_TAGS[item.slot] && <span className="day__tag">{SLOT_TAGS[item.slot]}</span>}
                          {item.alreadyTaking && <span className="badge">Already taking</span>}
                        </span>
                        <span className="day__timing">{item.timing}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="day__empty">{EMPTY[t.id]}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="day__nav">
          <button type="button" className="day__arrow" onClick={() => go(index - 1)}>
            <span className="arrow arrow--back" aria-hidden="true">←</span>
            <span className="visually-hidden">Show </span>
            {prev.label}
          </button>
          <span className="day__dots" aria-hidden="true">
            {times.map((t, i) => (
              <span key={t.id} className={`day__dot${i === index ? ' is-active' : ''}`} />
            ))}
          </span>
          <button type="button" className="day__arrow" onClick={() => go(index + 1)}>
            <span className="visually-hidden">Show </span>
            {next.label}
            <span className="arrow arrow--forward" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
