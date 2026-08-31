import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <>
      <div className="top-bar">
        <span>⚡ Smart Appliances for Modern Living</span>
        <span>🚚 Free Delivery on Selected Appliances</span>
        <span>🛡️ Trusted Quality & Support</span>
      </div>

      <header className="header">
        <div className="brand">
          <div className="brand-icon">⌂</div>

          <div>
            <h1>HomeEase</h1>
            <p>Smart appliances. Better living.</p>
          </div>
        </div>

        <div className="header-badge">
          <span>✦</span>
          <div>
            <strong>Home Comfort</strong>
            <small>Made Simple</small>
          </div>
        </div>
      </header>

      <nav className="navbar">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
          end
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          About
        </NavLink>

        <NavLink
          to="/users"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Users
        </NavLink>
      </nav>
    </>
  );
}

export default Navbar;