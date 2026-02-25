import {useState, useEffect} from "react";
import "./SplashScreen.css";

// eslint-disable-next-line react/prop-types
const SplashScreen = ({onComplete}) => {
  const [visible, setVisible] = useState(true);
  const [showText, setShowText] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);

  useEffect(() => {
    const textTimer = setTimeout(() => {
      setShowText(true);
    }, 350);

    const subtitleTimer = setTimeout(() => {
      setShowSubtitle(true);
    }, 900);

    // fade out de todo
    const fadeTimer = setTimeout(() => {
      setVisible(false);
    }, 3200);


    const endTimer = setTimeout(() => {
      onComplete();
    }, 4000);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(subtitleTimer);
      clearTimeout(fadeTimer);
      clearTimeout(endTimer);
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div className={`splash-screen ${!visible ? "fade-out" : ""}`}>
      <div className="background-animation">
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
        <div className="wave wave-1"></div>
        <div className="wave wave-2"></div>
      </div>
      
      <div className="splash-content">
        <h1 className={`brand-text ${showText ? "fade-in" : ""}`}>
          Luna Azul Clara
        </h1>
        <p className={`subtitle-text ${showSubtitle ? "fade-in" : ""}`}>
          Psicóloga especialista en niños
        </p>
        <div className="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;