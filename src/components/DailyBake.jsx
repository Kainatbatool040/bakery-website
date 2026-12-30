import { ClockIcon, FlameIcon } from './Icons';

export default function DailyBake({ schedule }) {
  const currentHour = new Date().getHours();

  return (
    <section id="daily-bake" className="bake-section" aria-labelledby="bake-heading">
      <div className="container">
        <div className="bake-header">
          <div>
            <span className="kicker">Oven Schedule</span>
            <h2 id="bake-heading">When it comes out <em>warm</em></h2>
          </div>
          <p className="bake-note">
            <ClockIcon /> Everything is shaped by hand and baked in stone-deck ovens in small morning batches.
          </p>
        </div>

        <div className="bake-timeline">
          {schedule.map((slot) => {
            const isActive = currentHour >= slot.hour && currentHour < slot.endHour;
            const isPast = currentHour >= slot.endHour;
            return (
              <article
                key={slot.time}
                className={`bake-card ${isActive ? 'is-live' : ''} ${isPast ? 'is-past' : ''}`}
              >
                <div className="bake-card-top">
                  <span className="bake-time">{slot.time}</span>
                  {isActive ? (
                    <span className="bake-status live">
                      <FlameIcon /> Out now
                    </span>
                  ) : isPast ? (
                    <span className="bake-status">Baked</span>
                  ) : (
                    <span className="bake-status upcoming">Upcoming</span>
                  )}
                </div>
                <h3>{slot.title}</h3>
                <p>{slot.items}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
