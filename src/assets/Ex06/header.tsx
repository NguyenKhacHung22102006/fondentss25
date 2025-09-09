import { NavLink } from "react-router-dom";

function Header() {
  const linkStyle = {
    margin: "0 10px",
    padding: "5px 10px",
    textDecoration: "none",
    color: "black",
  };

  const activeStyle = {
    backgroundColor: "red",
    color: "white",
  };

  return (
    <nav style={{ marginBottom: "20px" }}>
      <NavLink
        to="/"
        style={({ isActive }) =>
          isActive ? { ...linkStyle, ...activeStyle } : linkStyle
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/product"
        style={({ isActive }) =>
          isActive ? { ...linkStyle, ...activeStyle } : linkStyle
        }
      >
        Product
      </NavLink>

      <NavLink
        to="/detail"
        style={({ isActive }) =>
          isActive ? { ...linkStyle, ...activeStyle } : linkStyle
        }
      >
        Detail
      </NavLink>
    </nav>
  );
}

export default Header;
