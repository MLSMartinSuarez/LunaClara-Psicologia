import "./Inicio.css";
import lutsilu from "../../assets/lutsilu.png";

const Inicio = () => {
  return (
    <section id="inicio" className="inicio-section">
      <div className="inicio-content">
        <div className="presentation-container">
          <div className="image-section">
            <img src={lutsilu} alt="Luna Azul Clara" className="profile-image"/>
          </div>
          <div className="text-section">
            <h1>Psicóloga Infantojuvenil</h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor 
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis 
              nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore 
              eu fugiat nulla pariatur.
            </p>
            <p>
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia 
              deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste 
              natus error sit voluptatem accusantium doloremque laudantium.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Inicio;
