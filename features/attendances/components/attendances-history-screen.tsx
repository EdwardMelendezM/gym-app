"use client"

import {useState} from "react"
import Link from "next/link"
import {AttendanceRecord, Client} from "@prisma/client";

interface AttendanceHistoryScreenProps {
  clients: Client[]
  attendancesRecord: AttendanceRecord[]
}

export function AttendanceHistoryScreen({attendancesRecord: records,clients}: AttendanceHistoryScreenProps) {
  const [selectedClientId, setSelectedClientId] = useState("all")
  const loading = false;

  // const filteredRecords = selectedClientId === "all" ? records : getAttendanceByClient(selectedClientId)

  const sortedRecords = [...records].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "bg-primary/10 text-primary"
      case "absent":
        return "bg-destructive/10 text-destructive"
      case "late":
        return "bg-accent/10 text-accent"
      default:
        return "bg-muted"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Historial de asistencia</h1>
            <p className="text-muted-foreground mt-2">Ver todos los registros de asistencia</p>
          </div>
          <Link
            href="/dashboard/attendance"
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            + Asistencia
          </Link>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <label htmlFor="client-filter" className="block text-sm font-medium text-foreground mb-2">
            Filtro por cliente
          </label>
          <select
            id="client-filter"
            value={selectedClientId}
            onChange={(e) => setSelectedClientId(e.target.value)}
            className="w-full max-w-xs px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">Todos los clientes</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Cargando...</p>
          </div>
        ) : sortedRecords.length === 0 ? (
          <div className="bg-card border border-border rounded-lg p-12 text-center">
            <p className="text-muted-foreground mb-4">No se encontro registros de asistencia</p>
            <Link href="/dashboard/attendance" className="text-primary font-medium hover:underline">
              Asistenciar a un cliente
            </Link>
          </div>
        ) : (
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-secondary border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">#</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Cliente</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Curso</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Fecha</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Estado</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Notas</th>
              </tr>
              </thead>
              <tbody className="divide-y divide-border">
              {sortedRecords.map((record, index) => (
                <tr key={record.id} className="hover:bg-secondary/50 transition-colors">
                  <td className="px-6 py-4 text-foreground font-medium">{index + 1}</td>
                  <td className="px-6 py-4 text-foreground font-medium">{record.clientName}</td>
                  <td className="px-6 py-4 text-foreground">{record.course}</td>
                  <td className="px-6 py-4 text-foreground">{new Date(record.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-sm font-medium capitalize ${getStatusColor(record.status)}`}
                        >
                          {record.status}
                        </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground text-sm">{record.notes}</td>
                </tr>
              ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
