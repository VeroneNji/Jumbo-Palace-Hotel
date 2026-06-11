import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";
import { PageTransition } from "../components/PageTransition";
import {
  Star,
  ArrowRight,
  ShieldCheck,
  Zap,
  Anchor,
  Sparkles,
  MapPin,
  Coffee,
  Trophy,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Quote,
  Phone,
  Mail,
  Facebook,
  ExternalLink
} from "lucide-react";
import { hotelInfo, roomsData, reviewsData, servicesData, galleryData } from "../data/hotelData";
import "./Home.css";

export const Home: React.FC = () => {
  const { openBookingModal } = useBooking();
  const navigate = useNavigate();

  // Stats Counters
  const [experienceCount, setExperienceCount] = useState(0);
  const [roomsCount, setRoomsCount] = useState(0);
  const [hasStartedStats, setHasStartedStats] = useState(false);

  // Split Hero Availability Form state
  const [heroCheckIn, setHeroCheckIn] = useState("");
  const [heroCheckOut, setHeroCheckOut] = useState("");
  const [heroRoomType, setHeroRoomType] = useState("executive-suite");
  const [heroGuests, setHeroGuests] = useState("2");

  // Room Showcase Scroll State / Selected Room Index
  const [activeRoomIdx, setActiveRoomIdx] = useState(0);

  // Testimonials Slider State
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);

  // Trigger stats counter with intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasStartedStats) {
          setHasStartedStats(true);
        }
      },
      { threshold: 0.1 }
    );

    const statsElement = document.getElementById("stats-trigger-strip");
    if (statsElement) observer.observe(statsElement);

    return () => {
      if (statsElement) observer.unobserve(statsElement);
    };
  }, [hasStartedStats]);

  useEffect(() => {
    if (!hasStartedStats) return;

    const expTarget = hotelInfo.stats.experience;
    const roomTarget = hotelInfo.stats.roomsCount;

    let e = 0;
    let r = 0;

    const expInterval = setInterval(() => {
      if (e < expTarget) {
        e += 1;
        setExperienceCount(e);
      } else {
        clearInterval(expInterval);
        const roomsInterval = setInterval(() => {
          if (r < roomTarget) {
            r += 1;
            setRoomsCount(r);
          } else {
            clearInterval(roomsInterval);
          }
        }, 25);
      }
    }, 25);

    return () => {
      clearInterval(expInterval);
    };
  }, [hasStartedStats]);

  // Handle Hero Availability Form Submit
  const handleHeroBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Open standard booking modal with the chosen room
    openBookingModal(heroRoomType);
  };

  // Testimonials slider interval (auto-advance every 5 seconds)
  useEffect(() => {
    const testimonialTimer = setInterval(() => {
      setActiveReviewIdx((prevIdx) => (prevIdx + 1) % reviewsData.length);
    }, 5000);

    return () => clearInterval(testimonialTimer);
  }, []);

  const handlePrevReview = () => {
    setActiveReviewIdx((prev) => (prev === 0 ? reviewsData.length - 1 : prev - 1));
  };

  const handleNextReview = () => {
    setActiveReviewIdx((prev) => (prev + 1) % reviewsData.length);
  };

  // Curate only 5 gallery preview images as requested in asymmetric layout
  // 1 large landscape, 4 stacked square images
  const curatedGallery = galleryData.slice(0, 5);

  return (
    <PageTransition>
      {/* 2. SPLIT HERO: text left, large room image right, floating availability card overlaid */}
      <section className="luxury-split-hero">
        <div className="hero-dark-vignette"></div>
        <div className="split-hero-container">
          {/* Left Column: Brand Messaging */}
          <div className="hero-text-column">
            <div className="hero-eyebrow-accent animate-fade-in-up">
              <span className="star-dot">✦</span>
              <span>Victoria Hospitality Legacy Since 1984</span>
              <span className="star-dot">✦</span>
            </div>

            <h1 className="hero-main-title">
              {"Traditional Warmth. Modern Refined Luxury.".split(" ").map((word, i) => (
                <span key={i} className="word-fade-up" style={{ animationDelay: `${i * 0.12}s` }}>
                  {word}&nbsp;
                </span>
              ))}
            </h1>

            <p className="hero-copy-desc animate-fade-in-up" style={{ animationDelay: "1s" }}>
              For over {hotelInfo.stats.experience} years, Jumbo Palace Hotel has defined pristine hospitality in Limbe. Experience warm, authentic customer service combined with clean, gated safety.
            </p>

            <div className="hero-ctas animate-fade-in-up" style={{ animationDelay: "1.2s" }}>
              <button className="gold-hero-btn" onClick={() => openBookingModal()}>
                Reserve Your Suite
              </button>
              <Link to="/rooms" className="outline-hero-btn">
                Explore Accommodations
              </Link>
            </div>
          </div>

          {/* Right Column: Large Room Image & Overlaid Availability Form */}
          <div className="hero-image-column">
            <div className="hero-room-image-wrapper">
              <img
                src="https://jumbopalace.com/wp-content/uploads/2025/08/Jumbo-Palace-Hotel-25k-Rooms-TV-Bath-Hot-Cold-Water-Bed.-11-1024x576.jpg"
                alt="Executive Suite Bed Layout"
                className="hero-room-img"
              />
              <div className="image-overlay-gradient"></div>
            </div>

            {/* Overlaid Availability Flying Card */}
            <div className="availability-overnight-card animate-fade-in-up">
              <span className="card-heading-accent">Reserve with Confidence</span>
              <h3>Check Availability</h3>
              <form onSubmit={handleHeroBookingSubmit} className="hero-form-layout">
                <div className="hero-form-grid">
                  <div className="hero-input-group">
                    <label>Check In</label>
                    <input
                      type="date"
                      required
                      value={heroCheckIn}
                      onChange={(e) => setHeroCheckIn(e.target.value)}
                    />
                  </div>
                  <div className="hero-input-group">
                    <label>Check Out</label>
                    <input
                      type="date"
                      required
                      value={heroCheckOut}
                      onChange={(e) => setHeroCheckOut(e.target.value)}
                    />
                  </div>
                  <div className="hero-input-group">
                    <label>Preferred Suite</label>
                    <select
                      value={heroRoomType}
                      onChange={(e) => setHeroRoomType(e.target.value)}
                    >
                      <option value="executive-suite">Executive Suite (XAF 25,000)</option>
                      <option value="club-room">Club Room (XAF 15,000)</option>
                    </select>
                  </div>
                  <div className="hero-input-group">
                    <label>Guests</label>
                    <select
                      value={heroGuests}
                      onChange={(e) => setHeroGuests(e.target.value)}
                    >
                      <option value="1">1 Person</option>
                      <option value="2">2 Persons</option>
                      <option value="3">3 Persons</option>
                      <option value="4">4+ Family Option</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="hero-availability-submit-btn">
                  Check Available Rooms
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Scroll down mouse wheel bouncing indicator */}
        <div
          className="hero-scroll-indicator"
          onClick={() => document.getElementById("stats-trigger-strip")?.scrollIntoView({ behavior: "smooth" })}
        >
          <div className="scroll-bouncing-arrow">
            <ChevronDown size={24} />
          </div>
          <span className="scroll-text">Scroll To Discover</span>
        </div>
      </section>

      {/* 3. TRUST STRIP (rating, years, rooms, location) */}
      <section className="home-trust-strip" id="stats-trigger-strip">
        <div className="trust-strip-container">
          <div className="trust-item">
            <div className="trust-icon">
              <Star size={20} fill="#D4A853" color="#D4A853" />
            </div>
            <div className="trust-meta">
              <h4>{hotelInfo.stats.rating} Star Service</h4>
              <p>Top Ranked TripAdvisor</p>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon">
              <Trophy size={20} />
            </div>
            <div className="trust-meta">
              <h4>{experienceCount > 0 ? experienceCount : hotelInfo.stats.experience} Years Legacy</h4>
              <p>Victoria Roots Founded 1984</p>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon">
              <Coffee size={20} />
            </div>
            <div className="trust-meta">
              <h4>{roomsCount > 0 ? roomsCount : hotelInfo.stats.roomsCount} Luxury Suites</h4>
              <p>Recently Expanded Spaces</p>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon">
              <MapPin size={20} />
            </div>
            <div className="trust-meta">
              <h4>Coastline City Center</h4>
              <p>Adamu Street, New Town</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED EXPERIENCE: full-width immersive dark section with beach + botanic garden + restaurant in large panels */}
      <section className="featured-experience-immersive">
        <div className="immersive-experience-container">
          <div className="section-title-block text-center">
            <span className="immersive-subhead">Gilded Limbe Excursions</span>
            <h2>Curated Local Discoveries</h2>
            <p className="immersive-desc">
              We orchestrate smooth local guidance, security escorts, and VIP arrangements to make your Limbe journey effortless.
            </p>
          </div>

          <div className="immersive-panels-grid">
            {/* Panel 1: Beach Access */}
            <div className="immersive-panel panel-large">
              <img
                src="https://jumbopalace.com/wp-content/uploads/2025/08/Jumbo-Palace-Entrance-and-Parking-Area-1-300x169.jpg"
                alt="Limbe volcanic black sands beach coastline access"
                className="panel-img"
              />
              <div className="panel-gradient-overlay"></div>
              <div className="panel-content-overlay">
                <span className="panel-badge">Coastline</span>
                <h3>Volcanic Black Sand Beach</h3>
                <p>
                  A brief scenic stroll leads you directly onto Limbe's iconic dark sands. Enjoy fresh daily sea breezes, local canoe displays, and beachside charcoal grilled fish markets.
                </p>
              </div>
            </div>

            {/* Panel 2: Botanic Gardens */}
            <div className="immersive-panel">
              <img
                src="https://jumbopalace.com/wp-content/uploads/2025/08/Jumbo-Palace-Reception-Area-Drinks-300x169.jpg"
                alt="Victorian garden rainforest jungle trail guide"
                className="panel-img"
              />
              <div className="panel-gradient-overlay"></div>
              <div className="panel-content-overlay">
                <span className="panel-badge">Nature Canopy</span>
                <h3>Historic Botanic Gardens</h3>
                <p>
                  Founded in 1892, explore dense jungle trails, rare rainforest canopy trees, flowing clear water streams, and local floral greenhouses.
                </p>
              </div>
            </div>

            {/* Panel 3: Gourmet Local Restaurant */}
            <div className="immersive-panel">
              <img
                src="https://jumbopalace.com/wp-content/uploads/2025/08/Jumbo-Palace-Snack-Bar-5-300x169.jpg"
                alt="Premium gourmet dinner bar drinks selection"
                className="panel-img"
              />
              <div className="panel-gradient-overlay"></div>
              <div className="panel-content-overlay">
                <span className="panel-badge">Culinary Mastery</span>
                <h3>Fine Cameroon Culinary</h3>
                <p>
                  Dine on authentic sea-to-table Cameroonian delicacies, spice-rubbed plantains, and rich continental standard breakfast courses from our in-house chef.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ROOM SHOWCASE: horizontal scroll, each room full viewport width */}
      <section className="room-showcase-viewport-scroller">
        <div className="scroller-viewport-container">
          <div className="scroller-header flex items-center justify-between">
            <div>
              <span className="scroller-subheading">Sleeping Sanctuaries</span>
              <h2 className="scroller-title text-white">Our Master Suites</h2>
            </div>
            <div className="scroller-nav-buttons">
              <button
                className="scroller-btn-arrow"
                onClick={() => setActiveRoomIdx((prev) => (prev === 0 ? roomsData.length - 1 : prev - 1))}
                aria-label="Previous suite"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                className="scroller-btn-arrow"
                onClick={() => setActiveRoomIdx((prev) => (prev + 1) % roomsData.length)}
                aria-label="Next suite"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          <div className="scroller-carousel-viewport">
            {roomsData.map((room, idx) => (
              <div
                key={room.id}
                className={`viewport-room-panel ${idx === activeRoomIdx ? "active-panel" : ""}`}
                style={{
                  backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.85) 100%), url(${room.mainImage})`,
                }}
              >
                <div className="panel-interior-details">
                  <div className="panel-left-meta">
                    <span className="room-class-tag">{room.type}</span>
                    <h3>{room.title}</h3>
                    <p className="room-brief-description">{room.description}</p>
                    <div className="price-tag-gold-shield">
                      <span>XAF {room.price.toLocaleString()}</span> <small>/ Night</small>
                    </div>
                  </div>

                  <div className="panel-right-features">
                    <h4>Included In Your Stay</h4>
                    <ul className="editorial-check-grid">
                      {room.features.slice(0, 6).map((feat, fIdx) => (
                        <li key={fIdx}>
                          <span className="accent-checkmark">✓</span> {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="panel-bottom-cta">
                    <button className="gold-scroller-book-btn" onClick={() => openBookingModal(room.id)}>
                      Book This Suite Instantly
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US: bold dark section with large numbers (42, 34, 24/7) */}
      <section className="why-choose-us-mega-numbers">
        <div className="mega-numbers-container">
          <div className="section-title-block text-center">
            <span className="immersive-subhead">Our Enduring Absolute Commitments</span>
            <h2 className="text-white">Why Our Guests Return</h2>
            <div className="gilded-header-divider"></div>
          </div>

          <div className="numbers-showcase-grid">
            <div className="number-unit-card">
              <span className="mega-bold-number">42</span>
              <div className="number-meta">
                <h4>Years Gilded Legacy</h4>
                <p>Providing impeccable welcoming environments for regional dignitaries and global wanderers since 1984.</p>
              </div>
            </div>

            <div className="number-unit-card">
              <span className="mega-bold-number">34</span>
              <div className="number-meta">
                <h4>Private Suites Expanded</h4>
                <p>Fully tailored sleeping sanctuaries featuring high-speed digital web links and modern custom conveniences.</p>
              </div>
            </div>

            <div className="number-unit-card">
              <span className="mega-bold-number">24/7</span>
              <div className="number-meta">
                <h4>Gated Care & Standby Power</h4>
                <p>Round-the-clock patrol wardens coupled with an heavy automatic three-phase diesel electricity backup system.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ABOUT: cinematic split — dark bg, text left 60%, image right bleeding to screen edge, gold vertical separator */}
      <section className="about-cinematic-split">
        <div className="cinematic-split-grid">
          {/* Left Column (60% width) */}
          <div className="split-text-block">
            <span className="brand-gilded-eyebrow">A Living Legend</span>
            <h2>Our Legacy of Authentic Victoria Welcome</h2>
            <div className="gilded-header-divider align-left"></div>

            <p className="split-p text-justify">
              Jumbo Palace Hotel stands as one of the oldest and most respected family-friendly hotels in Limbe. Established in 1984 under the pioneering legacy of Victoria hospitality, we have offered a welcoming shelter for dignitaries, business executives, and globetrotters alike.
            </p>

            <blockquote className="split-luxury-pull-quote">
              "Our custom is to greet you not as a temporary check-in, but as returning dynasty heirs."
            </blockquote>

            <p className="split-p text-justify">
              Nestled at Adamu Street in New Town, we pride ourselves on placing you directly adjacent to Limbe's coastal beaches, the historic Botanic Gardens, and the city's active nightlife. Recently expanded to include 34 tailored rooms, a boutique lounge, a premium restaurant, and a standby electrical generator.
            </p>

            {/* Counters below text */}
            <div className="split-stats-row">
              <div className="split-stat-item">
                <span className="split-stat-num">{hotelInfo.stats.experience}+</span>
                <span className="split-stat-lbl">Years of Excellence</span>
              </div>
              <div className="split-stat-item">
                <span className="split-stat-num">{hotelInfo.stats.roomsCount}</span>
                <span className="split-stat-lbl">Executive Suites</span>
              </div>
              <div className="split-stat-item">
                <span className="split-stat-num">{hotelInfo.stats.rating}</span>
                <span className="split-stat-lbl">TripAdvisor Score</span>
              </div>
            </div>

            <div className="split-cta-holder">
              <Link to="/about" className="learn-more-link">
                Discover Our Complete Story <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Golden Separator line */}
          <div className="cinematic-gold-separator"></div>

          {/* Right Column: Bleeding image with no padding */}
          <div className="split-image-block">
            <img
              src="https://jumbopalace.com/wp-content/uploads/2025/08/Jumbo-Palace-Reception-Area-1-1024x576.jpg"
              alt="Luxury Reception Lobby Area"
              className="split-bleed-img"
            />
            <div className="split-image-shadow-overlay"></div>
          </div>
        </div>
      </section>

      {/* 8. AMENITIES: dark burgundy section, editorial numbered list style */}
      <section className="amenities-editorial-burgundy">
        <div className="burgundy-interior-container">
          <div className="section-title-block text-center">
            <span className="immersive-subhead text-white-opacity">Palace Conveniences</span>
            <h2 className="text-white">Our Premium In-House Conveniences</h2>
            <p className="burgundy-desc">
              Every detail is meticulously planned to guarantee complete peace of mind, continuous comfort, and absolute culinary bliss.
            </p>
          </div>

          <div className="editorial-amenities-grid">
            {/* Item 1 */}
            <div className="editorial-amenit-item">
              <div className="item-editorial-header">
                <span className="item-number">01</span>
                <span className="item-title">Standby Electrical Generator</span>
              </div>
              <p className="item-description">
                Our heavy-duty diesel generator starts automatically within seconds of grid fluctuation, maintaining active AC, Wi-Fi, and hot water.
              </p>
            </div>

            {/* Item 2 */}
            <div className="editorial-amenit-item">
              <div className="item-editorial-header">
                <span className="item-number">02</span>
                <span className="item-title">Gated Compound Security</span>
              </div>
              <p className="item-description">
                Spacious physical walls compound protected 24/7 by professional security wardens and gated entry control lists.
              </p>
            </div>

            {/* Item 3 */}
            <div className="editorial-amenit-item">
              <div className="item-editorial-header">
                <span className="item-number">03</span>
                <span className="item-title">Premium Gourmet Restaurant</span>
              </div>
              <p className="item-description">
                From fresh Cameroonian sea fish grilled on charcoal to fine continental breakfasts, our chef serves pure culinary perfection.
              </p>
            </div>

            {/* Item 4 */}
            <div className="editorial-amenit-item">
              <div className="item-editorial-header">
                <span className="item-number">04</span>
                <span className="item-title">Classy Lobby Snack Bar</span>
              </div>
              <p className="item-description">
                Unwind with imported draft lines, fresh tropical juices, coffees, and light finger food in a sophisticated audio-ambience.
              </p>
            </div>

            {/* Item 5 */}
            <div className="editorial-amenit-item">
              <div className="item-editorial-header">
                <span className="item-number">05</span>
                <span className="item-title">Ultra-Speed Wi-Fi Networks</span>
              </div>
              <p className="item-description">
                Stay tightly connected with reliable high-speed fiber channels running throughout bedrooms and public reception spaces.
              </p>
            </div>

            {/* Item 6 */}
            <div className="editorial-amenit-item">
              <div className="item-editorial-header">
                <span className="item-number">06</span>
                <span className="item-title">Complimentary Beach Walks</span>
              </div>
              <p className="item-description">
                Direct walkable security lane access onto the famous black sands and open sea resorts of beautiful coastal Limbe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS: large single quote display, cream background */}
      <section className="testimonials-editorial-cream">
        <div className="cream-slider-container">
          <div className="massive-quote-icon">“</div>

          <div className="cream-active-slide animate-fade-in">
            <p className="cream-testimonial-text">
              "{reviewsData[activeReviewIdx].text}"
            </p>

            <div className="cream-author-block">
              <h4>{reviewsData[activeReviewIdx].name}</h4>
              <p className="author-subtext">
                {reviewsData[activeReviewIdx].badge} • {reviewsData[activeReviewIdx].country}
              </p>
              <div className="star-rating-row">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill={i < Math.floor(reviewsData[activeReviewIdx].rating) ? "#D4A853" : "transparent"}
                    color="#D4A853"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Slider Controllers */}
          <div className="cream-slider-navigation">
            <button className="slider-arrow button-prev" onClick={handlePrevReview}>
              <ChevronLeft size={20} />
            </button>
            <div className="pagination-dots">
              {reviewsData.map((_, i) => (
                <button
                  key={i}
                  className={`pag-dot ${i === activeReviewIdx ? "active-dot" : ""}`}
                  onClick={() => setActiveReviewIdx(i)}
                  aria-label={`Go to slide ${i + 1}`}
                ></button>
              ))}
            </div>
            <button className="slider-arrow button-next" onClick={handleNextReview}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* 10. GALLERY PREVIEW: asymmetric 5 images + View Gallery button */}
      <section className="home-gallery-preview-asymmetric">
        <div className="gallery-preview-container">
          <div className="section-title-block text-center text-dark">
            <span className="immersive-subhead text-primary">Visual Splendour</span>
            <h2 className="text-dark">Postcards from the Palace</h2>
            <p className="gallery-preview-para">
              Pre-view the comfort awaiting your check-in. Curated captures of our suites, lobby, lounges, and spaces.
            </p>
          </div>

          {/* Asymmetric 5-Image Grid */}
          <div className="asymmetric-photo-grid">
            {/* Left large spanning landscape image */}
            <div className="grid-item-large" onClick={() => navigate("/gallery")}>
              <img src={curatedGallery[0]?.url} alt={curatedGallery[0]?.caption} />
              <div className="item-hover-zoom-overlay">
                <span className="overlay-text">Explore Spaces</span>
                <span className="overlay-sub">{curatedGallery[0]?.caption}</span>
              </div>
            </div>

            {/* Right stacked container */}
            <div className="grid-items-stacked">
              <div className="stacked-row">
                <div className="grid-item-square" onClick={() => navigate("/gallery")}>
                  <img src={curatedGallery[1]?.url} alt={curatedGallery[1]?.caption} />
                  <div className="item-hover-zoom-overlay">
                    <span className="overlay-text">Lobby Lounge</span>
                  </div>
                </div>
                <div className="grid-item-square" onClick={() => navigate("/gallery")}>
                  <img src={curatedGallery[2]?.url} alt={curatedGallery[2]?.caption} />
                  <div className="item-hover-zoom-overlay">
                    <span className="overlay-text">Suites Bed</span>
                  </div>
                </div>
              </div>
              <div className="stacked-row">
                <div className="grid-item-square" onClick={() => navigate("/gallery")}>
                  <img src={curatedGallery[3]?.url} alt={curatedGallery[3]?.caption} />
                  <div className="item-hover-zoom-overlay">
                    <span className="overlay-text">Comfort standard</span>
                  </div>
                </div>
                <div className="grid-item-square" onClick={() => navigate("/gallery")}>
                  <img src={curatedGallery[4]?.url} alt={curatedGallery[4]?.caption} />
                  <div className="item-hover-zoom-overlay">
                    <span className="overlay-text">Cozy Corner</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="gallery-preview-cta text-center">
            <Link to="/gallery" className="gold-gallery-preview-btn">
              Explore Full Gallery <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 11. CTA BANNER: full width, phone number large, two action buttons */}
      <section className="home-cta-banner-large-phone">
        <div className="large-phone-banner-container text-center">
          <h2>Ready to Experience <span>Redefined Luxury</span>?</h2>
          <p className="cta-para-desc">
            Secure your preferred suite immediately or coordinate with our dispatch concierges via phone call/WhatsApp support.
          </p>

          <div className="large-phone-number-display">
            <a href={`tel:${hotelInfo.phoneNumbers[0]}`} className="hyper-phone-number">
              📞 {hotelInfo.phoneNumbers[0]}
            </a>
          </div>

          <div className="cta-action-buttons-holder">
            <button className="cta-primary-gold-btn" onClick={() => openBookingModal()}>
              📅 Book Your Suite Now
            </button>
            <a href={hotelInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" className="cta-secondary-whatsapp-btn">
              💬 Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
