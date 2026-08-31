import { Link } from "react-router-dom";

function About() {
  return (
    <div className="about-page">
      {/* About Hero */}
      <section className="about-hero">
        <div className="about-hero-content">
          <p className="about-label">ABOUT HOMEEASE</p>

          <h1>
            Smarter Homes,
            <br />
            <span>Better Living</span>
          </h1>

          <div className="about-line"></div>

          <p className="about-text">
            HomeEase is designed to make everyday living simpler through
            reliable, modern and smart home appliances.
          </p>

          <p className="about-text">
            From kitchen essentials to cooling and cleaning solutions,
            we help you discover technology that fits naturally into
            your lifestyle.
          </p>

          <Link to="/users" className="primary-button">
            Explore Our Users →
          </Link>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80"
            alt="Modern home kitchen"
          />
        </div>
      </section>

      {/* Values */}
      <section className="values-section">
        <div className="values-heading">
          <p>WHAT WE STAND FOR</p>
          <h2>Our Core Values</h2>
        </div>

        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">⚡</div>
            <h3>Smart Innovation</h3>
            <p>
              We focus on practical technology that makes everyday
              tasks easier and more convenient.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">✓</div>
            <h3>Reliable Quality</h3>
            <p>
              We believe home appliances should deliver dependable
              performance day after day.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">🌱</div>
            <h3>Energy Conscious</h3>
            <p>
              Modern appliances should support comfortable living
              while encouraging responsible energy use.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">♥</div>
            <h3>Customer First</h3>
            <p>
              We keep the experience simple, useful and focused on
              the needs of every customer.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="mission-section">
        <div className="mission-content">
          <p className="section-label">OUR MISSION</p>

          <h2>
            Bringing Technology
            <br />
            <span>Closer to Home</span>
          </h2>

          <p>
            Our mission is to connect people with appliances that
            combine functionality, comfort and modern design.
          </p>

          <div className="mission-stats">
            <div>
              <strong>6+</strong>
              <span>Appliance Categories</span>
            </div>

            <div>
              <strong>100%</strong>
              <span>Customer Focused</span>
            </div>

            <div>
              <strong>24/7</strong>
              <span>Digital Access</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <p>READY TO EXPLORE?</p>

        <h2>Discover the HomeEase Experience</h2>

        <p>
          Visit our user directory and explore the application.
        </p>

        <Link to="/users" className="primary-button">
          View Users →
        </Link>
      </section>
    </div>
  );
}

export default About;
