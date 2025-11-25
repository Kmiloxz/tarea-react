interface StudentCardProps {
nombre:string,
programa:string,
edad:number,
descripcion:string;

}

export default function StudentCard({nombre,programa,edad,descripcion}:StudentCardProps) {
  return (
    <div>
      <h2>{nombre}</h2>
      <h2>{programa}</h2>
    <h3>{edad}</h3>
    <p>{descripcion}</p>
    </div>
  )
}
