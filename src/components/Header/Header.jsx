import "./Header.css";
import NavBar from "./NavBar";

const Header = () => {
  return (
    <header className="header-container">
      <div className="header-content">
        <div className="brand-section">
          <h2 className="brand-name">Luna Azul Clara</h2>
          <span className="brand-subtitle">Psicóloga especialista en niños</span>
        </div>
        
        <NavBar/>
      </div>
    </header>
  );
};

export default Header;