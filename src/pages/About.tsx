import React from "react";
import { PageTransition } from "../components/PageTransition";
import { useBooking } from "../context/BookingContext";
import { hotelInfo } from "../data/hotelData";
import { Shield, Sparkles, Heart, Star, Compass, Award } from "lucide-react";
import { CinematicHeader } from "../components/CinematicHeader";
import "./About.css";

export const About: React.FC = () => {
  const { openBookingModal } = useBooking();

  return (
    <PageTransition>
      {/* 1. CINEMATIC BANNER */}
      <CinematicHeader
        title="Our Noble Heritage"
        backgroundImage="https://jumbopalace.com/wp-content/uploads/2025/08/Jumbo-Palace-Reception-Area-1-1024x576.jpg"
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "About Our Legacy" }
        ]}
      />

      {/* 2. CORE LEGACY PANEL */}
      <section className="about-narrative-section">
        <div className="about-container">
          <div className="narrative-grid">
            <div className="narrative-text">
              <span className="section-eyebrow">The Palace Chronology</span>
              <h2 className="section-heading-dark">Establishing Comfort for Forty-Two Years</h2>
              <div className="decor-line"></div>
              <p>
                Jumbo Palace Hotel stands as one of the oldest and most respected family-friendly hotels in Limbe. Established in 1984 under the pioneering legacy of Victoria hospitality, we have offered a welcoming shelter for dignitaries, business executives, and globetrotters alike.
              </p>
              <p>
                Nestled on Adamu Street in New Town, we pride ourselves on placing you directly adjacent to Limbe's coastal beaches, the historic Botanic Gardens, and the city's active nightlife surroundings. Recently expanded with modern luxury rooms, we ensure flawless modern details.
              </p>
              <p>
                Through its continuous development, the hotel has retained its reputation for offering a warm, welcoming environment — a true <strong>"home away from home."</strong>
              </p>
            </div>

            <div className="narrative-visuals">
              <div className="big-frame">
                <img
                  src="https://jumbopalace.com/wp-content/uploads/2025/08/Jumbo-Palace-Reception-Area-1-1024x576.jpg"
                  alt="Historic Jumbo Palace Lobby and Reception Desk"
                  loading="lazy"
                />
              </div>
              <div className="small-clip">
                <img
                  src="https://jumbopalace.com/wp-content/uploads/2025/08/Jumbo-Palace-Reception-Area-Drinks-300x169.jpg"
                  alt="Delicious hotel drinks showcase"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MISSION, VISION & PHILOSOPHY */}
      <section className="about-mv-section">
        <div className="about-container">
          <div className="mv-cards-grid">
            <div className="mv-card">
              <div className="mv-icon"><Compass size={32} /></div>
              <h3>Our Noble Mission</h3>
              <p>
                To provide standard hospitality with professional consistency. We strive day and night to deliver a secure, comfortable, and warm shelter where travelers discover Limbe with maximum ease.
              </p>
            </div>

            <div className="mv-card">
              <div className="mv-icon"><Award size={32} /></div>
              <h3>Our Core Vision</h3>
              <p>
                To remain the most reliable, historical, and high-quality luxury budget hotel model in the South West Region of Cameroon, by continuously upgrading standard modern comforts while retaining traditional warmths.
              </p>
            </div>

            <div className="mv-card">
              <div className="mv-icon"><Heart size={32} /></div>
              <h3>Hospitality Philosophy</h3>
              <p>
                "Excellence in Practice." We treat hospitality not merely as a transaction but as a calling. Proper service begins with a warm smile, requires flawless logistics (like 24/7 backup gen electricity), and ends with happy clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HISTORICAL MILESTONES */}
      <section className="about-history-timeline">
        <div className="about-container">
          <div className="text-center">
            <span className="section-eyebrow">Our Milestones</span>
            <h2 className="section-heading-dark text-center">Forty-Two Years of Steadfast Progress</h2>
            <p className="section-desc-para">
              Trace outstanding highlights of Jumbo Palace Hotel from our founding date up to modern days.
            </p>
          </div>

          <div className="milestones-ladder">
            <div className="ladder-row left-align">
              <div className="ladder-year">1984</div>
              <div className="ladder-box">
                <h3>Initial Groundbreaking</h3>
                <p>
                  Jumbo Palace is founded by visionary hosts on Adamu Street in New Town. It quickly attracts business reps arriving on local shipping routes in Limbe (Victoria) harbor.
                </p>
              </div>
            </div>

            <div className="ladder-row right-align">
              <div className="ladder-year">2005</div>
              <div className="ladder-box">
                <h3>The Gold Milestone</h3>
                <p>
                  Celebrating over 20 years of continuous operation. Upgraded our core dining restaurant and snack lounges, solidifying our ranking as a premier regional tourism hot spot.
                </p>
              </div>
            </div>

            <div className="ladder-row left-align">
              <div className="ladder-year">2025</div>
              <div className="ladder-box">
                <h3>Luxury Expansion</h3>
                <p>
                  A massive upgrade cycle adds 20 brand-new modern suites. It increases our inventory to 34 beautifully styled rooms, incorporating standard electrical generators and modern airflow.
                </p>
              </div>
            </div>

            <div className="ladder-row right-align">
              <div className="ladder-year">2026</div>
              <div className="ladder-box">
                <h3>Excellence in Practice</h3>
                <p>
                  With fully responsive mobile channels, client system connections, and modern amenities, we welcome you to experience historic Cameroonian comfort today.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BRAND VALUE PILLARS */}
      <section className="about-values-section">
        <div className="about-container">
          <div className="text-center">
            <span className="section-eyebrow">The Palace Promise</span>
            <h2 className="section-heading-dark text-center">Our Non-Negotiable Core Values</h2>
          </div>

          <div className="pillars-grid">
            <div className="pillar-item">
              <div className="pillar-num">01</div>
              <h4>Impeccable Security</h4>
              <p>Our gated compounds, expert security personnel and entry points are active 24/7 to safeguard your peace of mind.</p>
            </div>
            <div className="pillar-item">
              <div className="pillar-num">02</div>
              <h4>Reliable Infrastructure</h4>
              <p>From instant automatic backup diesel generators to high-speed secure Wi-Fi, our business logistics are flawless.</p>
            </div>
            <div className="pillar-item">
              <div className="pillar-num">03</div>
              <h4>Authentic Local Roots</h4>
              <p>We are proudly Cameroonian. We connect you directly with authentic local cuisines, tours, and the true soul of Limbe.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONVERSIONS CTA */}
      <section className="about-cta-panel">
        <div className="about-container">
          <div className="about-cta-interior">
            <h2>Experience Living Tradition</h2>
            <p>Make your stay in Limbe truly unforgettable. Select your preferred standard suite now.</p>
            <div className="about-buttons">
              <button className="about-book-btn" onClick={() => openBookingModal()}>
                📅 Book Your Suite
              </button>
              <a href={hotelInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" className="about-wa-btn">
                💬 Chat With Reception
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
