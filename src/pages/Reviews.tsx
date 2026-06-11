import React from "react";
import { PageTransition } from "../components/PageTransition";
import { TestimonialsSlider } from "../components/TestimonialsSlider";
import { reviewsData, hotelInfo } from "../data/hotelData";
import { Star, MessageSquare, ShieldCheck, Heart, User } from "lucide-react";
import { CinematicHeader } from "../components/CinematicHeader";
import "./Reviews.css";

export const Reviews: React.FC = () => {

  // Form ratings calculations
  const averageRating = hotelInfo.stats.rating;

  return (
    <PageTransition>
      {/* 1. CINEMATIC BANNER */}
      <CinematicHeader
        title="Guest Testimonials"
        backgroundImage="https://jumbopalace.com/wp-content/uploads/2025/08/Jumbo-Palace-Outside-2048x1152.jpg"
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Guest Reviews" }
        ]}
      />

      {/* 2. RATING SUMMARIES HEADER BLOCK */}
      <section className="rev-summaries-section">
        <div className="rev-container">
          <div className="metrics-box-grid">
            {/* Left big rating box */}
            <div className="metrics-card rating-score-card">
              <h3>Our Satisfaction Score</h3>
              <div className="score-big">{averageRating}</div>
              <div className="stars-row">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={20} fill="#D4A853" color="#D4A853" />
                ))}
              </div>
              <p>Based on 280+ Guest Reviews</p>
            </div>

            {/* Middle percentage bars */}
            <div className="metrics-card detail-bars-card">
              <h4>Review Breakdowns</h4>
              <div className="progress-bars-stack">
                <div className="bar-row">
                  <span>Excel (5★)</span>
                  <div className="progress-track"><div className="progress-fill" style={{ width: "92%" }}></div></div>
                  <span className="bar-pct">92%</span>
                </div>
                <div className="bar-row">
                  <span>Good (4★)</span>
                  <div className="progress-track"><div className="progress-fill" style={{ width: "6%" }}></div></div>
                  <span className="bar-pct">6%</span>
                </div>
                <div className="bar-row">
                  <span>Fair (3★)</span>
                  <div className="progress-track"><div className="progress-fill" style={{ width: "2%" }}></div></div>
                  <span className="bar-pct">2%</span>
                </div>
              </div>
            </div>

            {/* Right trust points list */}
            <div className="metrics-card pledges-check-card">
              <h4>Verified Trust Points</h4>
              <ul className="pledges-spec-list">
                <li><ShieldCheck size={18} className="trust-green" /> <span>100% Genuine, Verified Guests</span></li>
                <li><ShieldCheck size={18} className="trust-green" /> <span>Family-friendly historical seal</span></li>
                <li><ShieldCheck size={18} className="trust-green" /> <span>Rated best value in Limbe New Town</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE ROTATING GUEST SLIDER */}
      <section className="rev-slider-section">
        <div className="rev-container">
          <div className="text-center">
            <span className="rev-hero-eyebrow">Highlights</span>
            <h2 className="rev-section-title">Featured Reviews of the Season</h2>
          </div>
          <TestimonialsSlider />
        </div>
      </section>

      {/* 4. EXTENSIVE REVIEWS SCROLL LIST */}
      <section className="rev-feed-section">
        <div className="rev-container">
          <div className="text-center">
            <span className="rev-hero-eyebrow">Chronicled History</span>
            <h2 className="rev-section-title">Guest Log Book Entries</h2>
            <div className="decor-line" style={{ margin: "16px auto 48px" }}></div>
          </div>

          <div className="reviews-masonry-feed">
            {reviewsData.map((rev) => (
              <div key={rev.id} className="feed-review-card">
                <div className="review-card-head">
                  <div className="user-initial-avatar">
                    <User size={18} />
                  </div>
                  <div>
                    <h4 className="rev-user-name">{rev.name}</h4>
                    <div className="rev-row-specs">
                      <span className="rev-country">📍 {rev.country}</span>
                      <span className="dot-divider">•</span>
                      <span className="rev-date">{rev.date}</span>
                    </div>
                  </div>
                  <span className="rev-star-score">★ {rev.rating}</span>
                </div>

                <div className="rev-stars-inline">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={14}
                      className={idx < Math.floor(rev.rating) ? "star-gold" : "star-muted"}
                    />
                  ))}
                </div>

                <p className="rev-body-txt">"{rev.text}"</p>

                {rev.badge && (
                  <div className="rev-meta-pill">
                    <span>{rev.badge}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION - SUBMIT PUBLIC REVIEWS */}
      <section className="submit-ref-banner">
        <div className="rev-container">
          <div className="ref-banner-interior">
            <div className="heart-badge-block">
              <Heart size={28} fill="currentColor" />
            </div>
            <h2>Enjoyed Your Stay at Jumbo Palace?</h2>
            <p>
              Your feedback fuels our 42-year long heritage. Share your experience with the world on our official Facebook community page!
            </p>
            <div className="ref-banner-buttons">
              <a
                href={hotelInfo.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ref-fb-btn"
              >
                <MessageSquare size={16} /> Share Review On Facebook
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
