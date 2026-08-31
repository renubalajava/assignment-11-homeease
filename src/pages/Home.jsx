import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-small">SMART APPLIANCES FOR MODERN LIVING</p>

          <h1>
            Make Your Home
            <br />
            <span>Smarter & Better</span>
          </h1>

          <p className="hero-description">
            Discover reliable and modern home appliances designed
            to make everyday living easier, smarter and more comfortable.
          </p>

          <div className="hero-actions">
            <Link to="/users" className="primary-button">
              Explore Appliances →
            </Link>

            <Link to="/about" className="secondary-button">
              Learn More
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80"
            alt="Modern home kitchen with appliances"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <div className="section-heading">
          <p>EXPLORE OUR RANGE</p>
          <h2>Home Appliance Categories</h2>
          <span>
            Everything you need for a smarter home
          </span>
        </div>

        <div className="category-grid">
          <div className="category-card">
            <div className="category-icon">❄️</div>
            <h3>Refrigerators</h3>
            <p>Smart cooling solutions for every family.</p>
          </div>

          <div className="category-card">
            <div className="category-icon">🧺</div>
            <h3>Washing Machines</h3>
            <p>Powerful cleaning with effortless controls.</p>
          </div>

          <div className="category-card">
            <div className="category-icon">🍳</div>
            <h3>Kitchen Appliances</h3>
            <p>Modern tools for faster everyday cooking.</p>
          </div>

          <div className="category-card">
            <div className="category-icon">🌬️</div>
            <h3>Air Conditioners</h3>
            <p>Comfortable cooling for every season.</p>
          </div>

          <div className="category-card">
            <div className="category-icon">📺</div>
            <h3>Entertainment</h3>
            <p>Bring smarter entertainment into your home.</p>
          </div>

          <div className="category-card">
            <div className="category-icon">🧹</div>
            <h3>Cleaning Appliances</h3>
            <p>Make cleaning simple, quick and efficient.</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">
        <div className="why-image">
          <img
            src="https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=1000&q=80"
            alt="Smart home appliance"
          />
        </div>

        <div className="why-content">
          <p className="section-label">WHY HOMEEASE?</p>

          <h2>
            Technology That
            <br />
            <span>Fits Your Lifestyle</span>
          </h2>

          <p>
            We bring together dependable appliances and smart
            technology to create a more comfortable everyday home.
          </p>

          <div className="benefits">
            <div className="benefit">
              <span>✓</span>
              <div>
                <h3>Quality Products</h3>
                <p>Built for reliable everyday performance.</p>
              </div>
            </div>

            <div className="benefit">
              <span>⚡</span>
              <div>
                <h3>Energy Efficient</h3>
                <p>Designed to help you use energy wisely.</p>
              </div>
            </div>

            <div className="benefit">
              <span>🛡️</span>
              <div>
                <h3>Trusted Support</h3>
                <p>Helpful service whenever you need it.</p>
              </div>
            </div>
          </div>

          <Link to="/about" className="primary-button">
            Discover HomeEase →
          </Link>
        </div>
      </section>

      {/* Users Requirement */}
      <section className="home-users-section">
        <div>
          <p className="section-label">HOMEEASE COMMUNITY</p>

          <h2>Meet Our Users</h2>

          <p>
            Explore our user directory and view individual
            user profiles through our interactive application.
          </p>
        </div>

        <Link to="/users" className="primary-button">
          View Users →
        </Link>
      </section>
    </div>
  );
}

export default Home;