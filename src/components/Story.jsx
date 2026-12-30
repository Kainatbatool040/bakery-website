export default function Story({ story, image }) {
  return (
    <section id="story" className="story-section" aria-labelledby="story-heading">
      <div className="container story-grid">
        <div className="story-media-wrap">
          <div className="story-image-frame">
            <img
              src={image}
              alt="Baker dusting and scoring an unbaked country sourdough boule on a wooden workbench"
            />
          </div>
          <div className="story-float-card">
            <span className="story-float-num">48 hrs</span>
            <p>Cold-proofed slowly for deeper flavor, caramelized crust, and a tender open crumb.</p>
          </div>
        </div>

        <div className="story-content">
          <span className="kicker">Our Craft</span>
          <h2 id="story-heading">
            Flour, water, salt, and <em>patience.</em>
          </h2>
          <p className="story-lead">{story.lead}</p>
          <p className="story-body">{story.body}</p>

          <blockquote className="story-quote">
            <p>&ldquo;{story.quote}&rdquo;</p>
            <cite>— {story.author}</cite>
          </blockquote>

          <div className="story-stats">
            {story.stats.map((stat) => (
              <div key={stat.label} className="story-stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
