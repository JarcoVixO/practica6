import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function PaginaInicio() {
  const [totalServicios, totalReservas] = await Promise.all([
    prisma.servicio.count(),
    prisma.reserva.count(),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-1 text-white">Bienvenido</h1>
      <div className="grid grid-cols-2 gap-4 mb-10">
        <div className="border border-slate-200 rounded-lg p-6 bg-white text-slate-950">
          <p className="text-xs text-slate-600 uppercase mb-1">Servicios</p>
          <p className="text-3xl font-semibold text-slate-950">{totalServicios}</p>
        </div>
        <div className="border border-slate-200 rounded-lg p-6 bg-white text-slate-950">
          <p className="text-xs text-slate-600 uppercase mb-1">Reservas</p>
          <p className="text-3xl font-semibold text-slate-950">{totalReservas}</p>
        </div>
      </div>
      <Link
        href="/servicios/nuevo"
        className="bg-white text-slate-950 px-4 py-2 rounded text-sm hover:bg-slate-200 transition-colors"
      >
        Agregar servicio
      </Link>
    </div>
  );
}
