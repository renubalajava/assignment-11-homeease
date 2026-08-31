import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Users from "./pages/Users";
import UserDetails from "./pages/UserDetails";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <Navbar />

        <main className="page-container">
          <Routes>

            {/* Home */}
            <Route
              path="/"
              element={<Home />}
            />

            {/* About */}
            <Route
              path="/about"
              element={<About />}
            />

            {/* Users */}
            <Route
              path="/users"
              element={<Users />}
            />

            {/* User Details - Dynamic ID */}
            <Route
              path="/users/:id"
              element={<UserDetails />}
            />

            {/* 404 */}
            <Route
              path="*"
              element={
                <div className="error-state">
                  <h2>404 - Page Not Found</h2>

                  <p>
                    Sorry, the page you are looking for does not exist.
                  </p>
                </div>
              }
            />

          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;