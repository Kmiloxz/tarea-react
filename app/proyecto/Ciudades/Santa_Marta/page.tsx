import React from "react";
import Link from "next/link";
import './estil.css'
export default function SantaMarta() {
  return (
      <div className="fixed inset-0 flex items-center justify-center bg-gray-100">

    <div className="container">
      {/* Header */}
      <header className="header">
        <h1>Santa Marta</h1>
        <p>Población aproximada: 500,000 habitantes</p>
      </header>

      {/* Imagen principal */}
      <div className="image-wrapper">
        <img
          src="https://turismo.encolombia.com/wp-content/uploads/2019/12/Playas-en-Santa-Marta.webp" // Imagen natural o de Santa Marta, puedes cambiarla
          alt="Vista panorámica de Santa Marta"
          className="main-image"
        />
      </div>

      {/* Descripción */}
      <section className="description">
        <p>
          Santa Marta, joya natural de la costa Caribe colombiana, combina
          playas cristalinas con una exuberante vegetación y montañas que
          abrazan la ciudad. Su entorno es un paraíso para amantes de la
          naturaleza y la tranquilidad.
        </p>
      </section>

      {/* Tarjetas */}
      <section className="cards">
        <div className="card">
          <h3>Parque Tayrona</h3>
          <p>
            Reserva natural con playas vírgenes, senderos en la selva y
            biodiversidad única, hogar de especies endémicas y ancestrales.
          </p>
        </div>

        <div className="card">
          <h3>Cerro de San Bernardo</h3>
          <p>
            Mirador con vistas espectaculares de la ciudad y la bahía, rodeado
            de vegetación tropical y senderos naturales.
          </p>
        </div>
      </section>

      {/* Botón volver */}
      <div className="button-wrapper">
        <Link href="/proyecto" className="button">
          ← Volver a ciudades
        </Link>
      </div>
    </div>
    </div>
  );
}
