import { Link } from "react-router-dom";

function Navbar() {

  const token = localStorage.getItem("token");

  const logout = () => {

    localStorage.removeItem("token");

    alert("Logout Successful");

    window.location.reload();
  };

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">

      <Link
        className="navbar-brand"
        to="/"
      >
        Store Rating Platform
      </Link>

      <div className="ms-auto">

        <Link
          className="btn btn-outline-light me-2"
          to="/"
        >
          Home
        </Link>

        {
          token && (
            <>
              <Link
                className="btn btn-outline-light me-2"
                to="/dashboard"
              >
                Dashboard
              </Link>

              <Link
                className="btn btn-warning me-2"
                to="/add-store"
              >
                Add Store
              </Link>

              <button
                className="btn btn-danger"
                onClick={logout}
              >
                Logout
              </button>
            </>
          )
        }

        {
          !token && (
            <>
              <Link
                className="btn btn-outline-light me-2"
                to="/login"
              >
                Login
              </Link>

              <Link
                className="btn btn-outline-light me-2"
                to="/signup"
              >
                Signup
              </Link>
            </>
          )
        }

      </div>

    </nav>
  );
}

export default Navbar;