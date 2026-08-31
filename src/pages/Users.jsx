import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError("Unable to load users. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <section className="users-page">
      <div className="users-header">
        <p className="section-label">HOMEEASE COMMUNITY</p>

        <h1>Our Users</h1>

        <p>
          Meet the people exploring the HomeEase experience.
        </p>
      </div>

      {loading && (
        <div className="loading-state">
          <div className="loader"></div>
          <p>Loading users...</p>
        </div>
      )}

      {error && (
        <div className="error-state">
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && (
        <div className="users-grid">
          {users.map((user) => (
            <article className="user-card" key={user.id}>
              <div className="user-avatar">
                {user.name.charAt(0)}
              </div>

              <div className="user-info">
                <span>User #{user.id}</span>

                <h2>{user.name}</h2>

                <p>✉ {user.email}</p>

                <p>📍 {user.address.city}</p>

                <Link
                  to={`/users/${user.id}`}
                  className="user-details-button"
                >
                  View Details →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Users;