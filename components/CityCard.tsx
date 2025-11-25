import Image from "next/image";
import { Button } from "./ui/button";
import ImageWrapper from "./imagewrapper";
interface CityCardProps{
nombre:string,
imgUrl:string,
href:string;
    
}
export default function CityCard({nombre,imgUrl,href}:CityCardProps) {
  return (
    
   <div className="flex flex-col items-center justify-between bg-card rounded-xl shadow-md p-4 text-center w-full max-w-sm">
      {/* Nombre arriba */}
      <h2 className="text-xl font-bold mb-3">{nombre}</h2>

    <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
        <ImageWrapper
          src={imgUrl}
          alt={nombre}
        />
      </div>
         {/* Botón abajo */}
      <Button asChild className="mt-auto">
        <a href={href}>ingresar a {nombre}</a>
      </Button>
    </div>

  )
}
