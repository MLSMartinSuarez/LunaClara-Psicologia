import {useState, useEffect} from 'react';
import "./Main.css";
import Inicio from "./Inicio";
import SobreMi from "./SobreMi";
import Contacto from "./Contacto";

const Main = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 150);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className={`main-container ${visible ? "fade-in" : ""}`}>
      <div className="content">
        <Inicio/>
        <SobreMi/>
        <Contacto/>
      </div>
    </main>
  );
};

export default Main;