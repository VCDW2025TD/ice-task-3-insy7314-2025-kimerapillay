import { Link } from "react-router-dom";

const isLoggedIn = () => !!localStorage.getItem("token");

export default function Layout({ children }) {
  const loggedIn = isLoggedIn();

  return (
    <div className="container">
      <nav className="nav">
        <Link to="/">Home</Link>
        {loggedIn ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/logout">Logout</Link>
          </>
        ) : (
          <>
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
          </>
        )}
      </nav>

      <main className="content">{children}</main>
      <footer className="footer">SecureBlog Frontend</footer>
    </div>
  );
}
