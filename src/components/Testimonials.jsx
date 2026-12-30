import { StarIcon } from './Icons';

export default function Testimonials({ reviews }) {
  return (
    <section id="reviews" className="reviews-section" aria-labelledby="reviews-heading">
      <div className="container">
        <div className="section-header-centered">
          <span className="kicker">Neighborhood Love</span>
          <h2 id="reviews-heading">What regulars <em>say</em></h2>
          <p className="section-intro">
            From Saturday morning coffee lines to family birthday tables — thank you for making us part of your week.
          </p>
        </div>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <figure key={review.name} className="review-card">
              <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, idx) => (
                  <StarIcon key={idx} filled={idx < review.rating} />
                ))}
              </div>
              <blockquote className="review-text">&ldquo;{review.text}&rdquo;</blockquote>
              <figcaption className="review-author">
                <div className="author-avatar" aria-hidden="true">
                  {review.initials}
                </div>
                <div>
                  <strong>{review.name}</strong>
                  <span>{review.favorite}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
