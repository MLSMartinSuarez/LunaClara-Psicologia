import "./NavBar.css";

const NavBar = () => {
  return (
    <nav className="navbar">
      <ul className="nav-menu">
        <li className="nav-item">
          <a href="#inicio" className="nav-link active">Inicio</a>
        </li>
        <li className="nav-item">
          <a href="#sobre-mi" className="nav-link">Sobre mi</a>
        </li>
        <li className="nav-item">
          <a href="#contacto" className="nav-link">Contacto</a>
        </li>
      </ul>
      
      <div className="mobile-menu-toggle">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
};

export default NavBar;