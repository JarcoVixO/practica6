import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { BotonEliminarReserva } from "./boton-eliminar";
import { tarjeta } from "@/app/lib/estilos";

const etiquetaEstado: Record<string, string> = {
  pendiente: "bg-amber-50 text-amber-800 border-amber-200",
  confirmada: "bg-emerald-50 text-emerald-800 border-emerald-200",
  cancelada: "bg-slate-100 text-slate-700 border-slate-300",
};

type PaginaReservasProps = {
  searchParams: Promise<{ estado?: string }>;
};

export default async function PaginaReservas({
  searchParams,
}: PaginaReservasProps) {
  const { estado } = await searchParams;
  const estadoFiltrado =
    estado === "pendiente" || estado === "confirmada" || estado === "cancelada"
      ? estado
      : undefined;

  const reservas = await prisma.reserva.findMany({
    where: estadoFiltrado ? { estado: estadoFiltrado } : undefined,
    orderBy: { fecha: "asc" },
    include: { servicio: true },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-white">Reservas</h1>
        <Link
          href="/reservas/nueva"
          className="bg-white text-slate-950 px-4 py-2 rounded text-sm hover:bg-slate-200 transition-colors"
        >
          Nueva reserva
        </Link>
      </div>

      <div className="flex items-center gap-4 mb-6">
        <Link
          href="/reservas"
          className={
            !estadoFiltrado
              ? "text-white font-medium text-sm"
              : "text-slate-300 text-sm hover:text-white"
          }
        >
          Todas
        </Link>
        <Link
          href="/reservas?estado=pendiente"
          className={
            estadoFiltrado === "pendiente"
              ? "text-white font-medium text-sm"
              : "text-slate-300 text-sm hover:text-white"
          }
        >
          Pendientes
        </Link>
        <Link
          href="/reservas?estado=confirmada"
          className={
            estadoFiltrado === "confirmada"
              ? "text-white font-medium text-sm"
              : "text-slate-300 text-sm hover:text-white"
          }
        >
          Confirmadas
        </Link>
        <Link
          href="/reservas?estado=cancelada"
          className={
            estadoFiltrado === "cancelada"
              ? "text-white font-medium text-sm"
              : "text-slate-300 text-sm hover:text-white"
          }
        >
          Canceladas
        </Link>
      </div>

      {reservas.length === 0 ? (
        <p className="text-sm text-slate-300">No hay reservas registradas.</p>
      ) : (
        <ul className="space-y-3">
          {reservas.map((reserva) => (
            <li
              key={reserva.id}
              className={`${tarjeta} flex items-start justify-between`}
            >
              <div>
                <p className="font-medium text-sm text-slate-950">
                  {reserva.nombre}
                </p>
                <p className="text-xs text-slate-600 mt-0.5">{reserva.correo}</p>
                <p className="text-xs text-slate-700 mt-1">
                  {reserva.servicio.nombre} —{" "}
                  {new Date(reserva.fecha).toLocaleString("es-SV")}
                </p>
                <span
                  className={`inline-block mt-2 text-xs px-2 py-0.5 rounded border ${
                    etiquetaEstado[reserva.estado] ?? etiquetaEstado.pendiente
                  }`}
                >
                  {reserva.estado}
                </span>
              </div>
              <BotonEliminarReserva id={reserva.id} estado={reserva.estado} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
