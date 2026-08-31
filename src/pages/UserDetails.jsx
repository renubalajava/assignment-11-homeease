import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function UserDetails() {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );

        if (!response.ok) {
          throw new Error("User not found");
        }

        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError("Unable to load user details.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (loading) {
    return (
      <section className="details-page">
        <div className="loading-state">
          <div className="loader"></div>
          <p>Loading user details...</p>
        </div>
      </section>
    );
  }

  if (error || !user) {
    return (
      <section className="details-page">
        <div className="error-state">
          <h2>User Not Found</h2>
          <p>{error}</p>

          <Link to="/users" className="primary-button">
            ← Back to Users
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="details-page">
      <div className="details-header">
        <Link to="/users" className="back-link">
          ← Back to Users
        </Link>
      </div>

      <div className="user-details-card">
        <div className="details-avatar">
          {user.name.charAt(0)}
        </div>

        <div className="details-content">
          <p className="user-number">USER #{user.id}</p>

          <h1>{user.name}</h1>

          <p className="details-username">
            @{user.username}
          </p>

          <div className="details-grid">
            <div className="detail-item">
              <span>✉</span>
              <div>
                <small>Email</small>
                <strong>{user.email}</strong>
              </div>
            </div>

            <div className="detail-item">
              <span>☎</span>
              <div>
                <small>Phone</small>
                <strong>{user.phone}</strong>
              </div>
            </div>

            <div className="detail-item">
              <span>🌐</span>
              <div>
                <small>Website</small>
                <strong>{user.website}</strong>
              </div>
            </div>

            <div className="detail-item">
              <span>🏢</span>
              <div>
                <small>Company</small>
                <strong>{user.company.name}</strong>
              </div>
            </div>

            <div className="detail-item">
              <span>📍</span>
              <div>
                <small>Address</small>
                <strong>
                  {user.address.street}, {user.address.suite}
                </strong>
                <strong>
                  {user.address.city}, {user.address.zipcode}
                </strong>
              </div>
            </div>
          </div>

          <Link to="/users" className="primary-button">
            View All Users →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default UserDetails;