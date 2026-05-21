import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const data = JSON.parse(localStorage.getItem("user"));

  const user = data?.user;

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="logo-area">
        <img
          src="https://cdn-icons-png.flaticon.com/512/201/201623.png"
          alt="logo"
          className="logo"
        />

        <h2>M16 Turismo</h2>
      </div>

      <div className="links">
        <Link to="/">Home</Link>

        {user && <Link to="/mispedidos">Mis Pedidos</Link>}

        {!user && <Link to="/login">Login</Link>}

        {!user && <Link to="/register">Register</Link>}

        {user && <span className="username">{user.nombre}</span>}

        {user && (
          <button className="logout-btn" onClick={logout}>
            Salir
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;