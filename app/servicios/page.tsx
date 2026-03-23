import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { BotonEliminarServicio } from "./boton-eliminar";
import { tarjeta } from "@/app/lib/estilos";

export default async function PaginaServicios() {
  const servicios = await prisma.servicio.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { reservas: true } } },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-white">Servicios</h1>
        <Link
          href="/servicios/nuevo"
          className="bg-white text-slate-950 px-4 py-2 rounded text-sm hover:bg-slate-200 transition-colors"
        >
          Agregar servicio
        </Link>
      </div>
      <ul className="space-y-3">
        {servicios.map((servicio) => (
          <li
            key={servicio.id}
            className={`${tarjeta} flex items-center justify-between`}
          >
            <div>
              <p className="font-medium text-sm text-slate-950">{servicio.nombre}</p>
              <p className="text-xs text-slate-600">
                {servicio.duracion} min — {servicio._count.reservas} reserva(s)
              </p>
            </div>
            <BotonEliminarServicio id={servicio.id} />
          </li>
        ))}
      </ul>
    </div>
  );
}
