import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
export default function PortfolioPage() {
  return (
    /* El contenedor principal */
    <main className="h-screen overflow-hidden flex flex-col md:p-6 bg-zinc-950 text-white">

      {/* EL GRID: 
        - grid: Activa el modo rejilla.
        - grid-cols-12: Divide el ancho en 12 columnas iguales.
        - grid-rows-6: Divide el alto en 6 filas.
        - h-[800px]: Le damos una altura fija para ver el efecto.
        - gap-4: Espacio entre las cajas.
      */}
      <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 flex-1 h-auto">

        {/* Caja 1: Perfil 
          - col-span-3: Ocupa 3 de las 12 columnas.
          - row-span-3: Ocupa 3 de las 6 filas.
        */}
        <div className="md:col-span-3 md:row-span-3 border border-zinc-800 rounded-2xl p-4">
          (3x3)
        </div>

        {/* Caja 2: Hero (La grande central) 
          - col-span-6: Ocupa las 6 columnas centrales.
          - row-span-4: Ocupa 4 filas hacia abajo.
        */}
        <div className="md:col-span-6 md:row-span-1 border border-zinc-800 rounded-2xl p-4 flex items-center justify-center">
          (6x1)
        </div>

        {/* Caja 3: Tech Stack (Derecha superior) */}
        <div className="md:col-span-3 md:row-span-2 border border-zinc-800 rounded-2xl p-6">
          (3x2)
        </div>

        {/* Caja 4: Contacto (Derecha media) */}
        <div className="md:col-span-6 md:row-span-3 border border-zinc-800 rounded-2xl p-6">
          (6x3)
        </div>

        {/* Caja 5: Métricas (Abajo izquierda) */}
        <div className="md:col-span-3 md:row-span-2 border border-zinc-800 rounded-2xl p-6">
          (3x2)
        </div>

        {/* Caja 6: Proyecto 1 */}
        <div className="md:col-span-3 md:row-span-3 border border-zinc-800 rounded-2xl p-6">
          (3x3)
        </div>

        {/* Caja 7: Proyecto 2 */}
        <div className="md:col-span-6 md:row-span-2 border border-zinc-800 rounded-2xl p-4">
          (6x2)
        </div>

        {/* Caja 8: Proyecto 3 */}
        <div className="md:col-span-3 md:row-span-2 border border-zinc-800 rounded-2xl p-6">
          (3x2)
        </div>
      </div>
    </main>
  );
}