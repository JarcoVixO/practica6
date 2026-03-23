"use client";

import {
  cancelarReserva,
  confirmarReserva,
  eliminarReserva,
} from "@/app/actions/reservas";
import { useState } from "react";
import { botonPeligro } from "@/app/lib/estilos";

export function BotonEliminarReserva({
  id,
  estado,
}: {
  id: number;
  estado: string;
}) {
  const [error, setError] = useState<string | null>(null);

  async function manejarClick() {
    const resultado = await eliminarReserva(id);
    if (!resultado.exito) {
      setError(resultado.mensaje ?? "Error desconocido.");
    }
  }

  async function manejarCancelar() {
    const resultado = await cancelarReserva(id);
    if (!resultado.exito) {
      setError(resultado.mensaje ?? "Error desconocido.");
    }
  }

  async function manejarConfirmar() {
    const resultado = await confirmarReserva(id);
    if (!resultado.exito) {
      setError(resultado.mensaje ?? "Error desconocido.");
    }
  }

  return (
    <div className="text-right shrink-0 ml-4">
      {estado === "pendiente" && (
        <button
          onClick={manejarConfirmar}
          className="text-sm text-emerald-700 hover:text-emerald-800 transition-colors block ml-auto"
        >
          Confirmar
        </button>
      )}
      {estado !== "cancelada" && (
        <button
          onClick={manejarCancelar}
          className="text-sm text-slate-700 hover:text-slate-900 transition-colors block ml-auto mt-1"
        >
          Cancelar
        </button>
      )}
      <button
        onClick={manejarClick}
        className={`${botonPeligro} block ml-auto mt-1`}
      >
        Eliminar
      </button>
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}
