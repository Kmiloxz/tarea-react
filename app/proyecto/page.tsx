"use client"

import CityCard from "@/components/CityCard"

export default function Ciudades() {
  return (
    <>
    <section className="flex flex-wrap justify-center gap-6 p-8">
      <CityCard
        nombre="Bogotá"
        imgUrl="/Bogota.jpg"
        href="/proyecto/Ciudades/Bogota"
      />
      <CityCard
        nombre="Cali"
        imgUrl="/Cali.jpg"
        href="/proyecto/Ciudades/Cali"
      />
      <CityCard
        nombre="Medellín"
        imgUrl="/Medellin.jpg"
        href="/proyecto/Ciudades/Medellin"
      />
      <CityCard
        nombre="Cartagena"
        imgUrl="/Cartagena.jpg"
        href="/proyecto/Ciudades/Cartagena"
      />
      <CityCard
        nombre="Barranquilla"
        imgUrl="/Barranquilla.jpg"
        href="/proyecto/Ciudades/Barranquilla"
      />
      <CityCard
        nombre="Santa marta "
        imgUrl="/Santa.jpg"
        href="/proyecto/Ciudades/Santa_Marta"
      />
    </section>
  
      
    </>
  )
}
