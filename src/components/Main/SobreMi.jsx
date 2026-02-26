import "./SobreMi.css";

const SobreMi = () => {
  return (
    <section id="sobre-mi" className="sobre-mi-section">
      <div className="sobre-mi-content">
        <div className="about-container">
          <div className="section-header">
            <h2>Sobre Mi</h2>
            <p className="intro-text">
              Conoce mi formación académica y las áreas en las que me especializo 
              para brindar el mejor acompañamiento profesional.
            </p>
          </div>

          <div className="credentials-grid">
            <div className="credentials-card">
              <h3>Formación Académica</h3>
              <div className="credentials-list">
                <div className="credential-item">
                  <span className="credential-title">Recibida de Psicóloga</span>
                  <span className="credential-detail">Título universitario</span>
                </div>
                <div className="credential-item">
                  <span className="credential-title">Postgrado</span>
                  <span className="credential-detail">Especialización avanzada</span>
                </div>
                <div className="credential-item">
                  <span className="credential-title">Curso de Evaluaciones</span>
                  <span className="credential-detail">Técnicas de diagnóstico</span>
                </div>
                <div className="credential-item">
                  <span className="credential-title">Curso de Parenting</span>
                  <span className="credential-detail">Orientación familiar</span>
                </div>
              </div>
            </div>

            <div className="specialties-card">
              <h3>Especialidades</h3>
              <div className="specialties-grid">
                <div className="specialty-item">
                  <div className="specialty-icon"></div>
                  <span>Trato con niños</span>
                </div>
                <div className="specialty-item">
                  <div className="specialty-icon"></div>
                  <span>Depresión</span>
                </div>
                <div className="specialty-item">
                  <div className="specialty-icon"></div>
                  <span>Charla a padres</span>
                </div>
                <div className="specialty-item">
                  <div className="specialty-icon"></div>
                  <span>Ansiedad</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SobreMi;
