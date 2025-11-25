"use client";

import React, { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function Contactanos() {
   
  const [form, setForm] = useState({
    nombre: "",
    apellidos: "",
    edad: "",
    correo: "",
    comentarios: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Datos enviados:\n
Nombre: ${form.nombre}
Apellidos: ${form.apellidos}
Edad: ${form.edad}
Correo: ${form.correo}
Comentarios: ${form.comentarios}`);
    setForm({
      nombre: "",
      apellidos: "",
      edad: "",
      correo: "",
      comentarios: "",
    });
  };

  return (
    
      <div className="fixed inset-0 flex items-center justify-center bg-gray-100">
    <div className="flex justify-center mt-12">
      <div className="w-full max-w-2xl p-8 bg-white rounded-lg shadow-md">
        <div className="flex items-center mb-6 space-x-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-10 text-yellow-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 12h2a2 2 0 0 1 2 2v6H4v-6a2 2 0 0 1 2-2h2m4-8v8m0 0L9 9m3 3 3-3" />
          </svg>
          <h1 className="text-3xl font-semibold text-yellow-600">Contáctanos</h1>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            name="nombre"
            type="text"
            placeholder="Nombre"
            value={form.nombre}
            onChange={handleChange}
            className="p-3 border-2 border-yellow-400 rounded focus:outline-yellow-500 w-full"
            required
          />
          <input
            name="apellidos"
            type="text"
            placeholder="Apellidos"
            value={form.apellidos}
            onChange={handleChange}
            className="p-3 border-2 border-yellow-400 rounded focus:outline-yellow-500 w-full"
            required
          />
          <input
            name="edad"
            type="number"
            placeholder="Edad"
            value={form.edad}
            onChange={handleChange}
            className="p-3 border-2 border-yellow-400 rounded focus:outline-yellow-500 w-full"
            min={1}
            required
          />
          <input
            name="correo"
            type="email"
            placeholder="Correo electrónico"
            value={form.correo}
            onChange={handleChange}
            className="p-3 border-2 border-yellow-400 rounded focus:outline-yellow-500 w-full"
            required
          />
          <Textarea
            name="comentarios"
            placeholder="Comentarios"
            value={form.comentarios}
            onChange={handleChange}
            rows={6}
            className="resize-none border-2 border-yellow-400 rounded p-3 focus:outline-yellow-500 w-full"
            required
          />
          <Button type="submit" className="bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-bold py-2 rounded transition-colors duration-300 w-full">
            Enviar
          </Button>
        </form>
      </div>
    </div>
    </div>
  );
}
