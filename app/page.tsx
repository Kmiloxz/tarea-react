import { Button } from "@/components/ui/button";
import StudentCard from "@/components/StudentCard";

export default function EstudiantePage() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-100">

      <div className="bg-white w-full max-w-2xl shadow-xl rounded-2xl p-8 flex items-center gap-6">

        {/* Avatar */}
        <div className="w-32 h-32 rounded-full overflow-hidden flex-shrink-0">
  <img
    src="/unnamed.jpg"
    alt="Avatar de Cristian"
    className="w-full h-full object-cover"
  />
</div>


        <div className="flex flex-col gap-4 w-full">
          <StudentCard
            nombre="Cristian Camilo Castañeda Villa"
            programa="Programación de Software"
            edad={17}
            descripcion="Soy un estudiante apasionado por la tecnología y el desarrollo web."
          />

          <Button asChild className="w-fit">
            <a href="/proyecto">Ir al Proyecto</a>
          </Button>
        </div>

      </div>

    </div>
  );
}
