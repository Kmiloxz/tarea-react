import "./estiloo.css";

export default function CaliPage() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-100">
    <div>
      {/* HERO */}
      <div
        className="hero"
        style={{
          backgroundImage:
            "url('https://destincolombia.com/wp-content/uploads/2018/08/vida-diurna-y-nocturna-en-cali.jpg')",
        }}
      >
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1 className="hero-title">CALI: CAPITAL MUNDIAL DE LA SALSA</h1>
          <p className="hero-sub">
            Una ciudad vibrante, llena de música, noches mágicas y una mezcla
            única de tradición y modernidad.
          </p>
          <button className="hero-btn">Descubrir más</button>
        </div>
      </div>

      {/* BOOKING BAR */}

      {/* SECCIÓN DE ATRACTIVOS */}
      <section style={{ width: "90%", margin: "0 auto 3rem" }}>
        <h2
          style={{
            textAlign: "center",
            color: "var(--primary)",
            marginBottom: "1.5rem",
            fontSize: "2rem",
          }}
        >
          Atractivos Turísticos de Cali
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
          }}
        >
          {/* Cerro de las Tres Cruces */}
          <div
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-lg)",
              padding: "1rem",
              boxShadow: "var(--shadow-md)",
            }}
          >
            <img
              src="https://th.bing.com/th/id/R.95a6b0b529240ac94082e80a84b6f8f6?rik=07Y2eGBtKrDrOw&riu=http%3a%2f%2fpicoloro.co%2fwp-content%2fuploads%2f2018%2f10%2fCerro-de-las-Tres-Cruces-Cali-Picoloro-Ecoturismo.jpg&ehk=Y%2bD2TuWxsJsyxxc4uzS9JeJwg%2bR5cv4AP5zin6qCyXA%3d&risl=&pid=ImgRaw&r=0"
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                borderRadius: "var(--radius-md)",
                marginBottom: "1rem",
              }}
            />
            <h3 style={{ marginBottom: "0.4rem" }}>Cerro de las Tres Cruces</h3>
            <p>
              Uno de los puntos más altos de Cali, famoso por sus vistas
              panorámicas y su ambiente deportivo. Un lugar ideal para caminar y
              conectar con la naturaleza.
            </p>
          </div>

          {/* Cristo Rey */}
          <div
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-lg)",
              padding: "1rem",
              boxShadow: "var(--shadow-md)",
            }}
          >
            <img
              src="https://www.imagendelosvallecaucanos.com/web/wp-content/uploads/2017/05/CALI-CRISTO-REY-e1595726279711.jpg"
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                borderRadius: "var(--radius-md)",
                marginBottom: "1rem",
              }}
            />
            <h3 style={{ marginBottom: "0.4rem" }}>Cristo Rey</h3>
            <p>
              Icono de la ciudad y uno de los miradores más visitados. Ofrece
              una vista espectacular de todo Cali, especialmente al atardecer.
            </p>
          </div>
        </div>
      </section>

      {/* ENLACE VOLVER */}
      <a href="/proyecto" className="back-link">
        ← Volver a ciudades
      </a>
    </div>
    </div>
  );
}
