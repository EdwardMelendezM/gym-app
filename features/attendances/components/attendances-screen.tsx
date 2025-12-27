"use client"

import React, {useTransition} from "react"

import {useState} from "react"
import Link from "next/link"

import {Client, Enrollment, AttendanceStatus} from "@prisma/client"
import {addAttendanceRecord} from "@/features/attendances/actions/add-attendance-record";
import {formatAttendanceStatus} from "@/features/attendances/dto/attendance-status";

interface AttendanceScreenProps {
  clients: Client[]
  enrollments: Enrollment[]
}

export const attendanceStatusOptions = Object.values(AttendanceStatus).map(
  (status) => ({
    value: status,
    label: formatAttendanceStatus(status),
  })
)


export default function AttendanceScreen({clients, enrollments}: AttendanceScreenProps) {
  const [selectedClientId, setSelectedClientId] = useState("")
  const [selectedEnrollmentId, setSelectedEnrollmentId] = useState("")
  const [date, setDate] = useState(new Date().toISOString().split("T")[0])
  const [status, setStatus] = useState<AttendanceStatus>("ABSENT")
  const [notes, setNotes] = useState("")

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isPending, startTransition] = useTransition();

  const clientEnrollments = selectedClientId ? enrollments.filter((e) => e.clientId === selectedClientId) : []


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (!selectedClientId || !selectedEnrollmentId || !date) {
      setError("Por favor, complete todos los campos obligatorios")
      return
    }

    const enrollment = enrollments.find((e) => e.id === selectedEnrollmentId)
    if (!enrollment) {
      setError("Inscripción no válida seleccionada")
      return
    }

    if (isPending) {
      return;
    }

    startTransition(async () => {
      const response = await addAttendanceRecord({
        clientId: selectedClientId,
        clientName: enrollment.clientName,
        enrollmentId: selectedEnrollmentId,
        course: enrollment.course,
        date,
        status,
        notes,
      })
      if (!response) {
        setError("No se pudo registrar la asistencia")
        return;
      }
      setSuccess("Registrado correctamente")
      setSelectedEnrollmentId("")
      setDate(new Date().toISOString().split("T")[0])
      setStatus("PRESENT")
      setNotes("")
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Registrar asistencia</h1>
          <p className="text-muted-foreground mt-2">
            Nuevo registro de asistencia para clientes inscritos en cursos.
          </p>
        </div>

        <div className="bg-card border border-border rounded-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="client" className="block text-sm font-medium text-foreground mb-2">
                Seleccionar cliente *
              </label>
              <select
                id="client"
                value={selectedClientId}
                onChange={(e) => {
                  setSelectedClientId(e.target.value)
                  setSelectedEnrollmentId("")
                }}
                className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">-- Select a client --</option>
                {clients.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.name}
                  </option>
                ))}
              </select>
            </div>

            {selectedClientId && (
              <div>
                <label htmlFor="enrollment" className="block text-sm font-medium text-foreground mb-2">
                  Seleccionar inscripcion *
                </label>
                {clientEnrollments.length === 0 ? (
                  <p className="text-muted-foreground">No enrollments found for this client</p>
                ) : (
                  <select
                    id="enrollment"
                    value={selectedEnrollmentId}
                    onChange={(e) => setSelectedEnrollmentId(e.target.value)}
                    className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">-- Select an enrollment --</option>
                    {clientEnrollments.map((enrollment) => (
                      <option key={enrollment.id} value={enrollment.id}>
                        {enrollment.course} ({enrollment.status})
                      </option>
                    ))}
                  </select>
                )}
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-foreground mb-2">
                  Dia *
                </label>
                <input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="status" className="block text-sm font-medium text-foreground mb-2">
                  Estatus *
                </label>
                <select
                  id="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as AttendanceStatus)}
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {
                    attendanceStatusOptions.map((attendanceStatusOption, index) =>
                      <option key={index} value={attendanceStatusOption.value}>{attendanceStatusOption.label}</option>
                    )
                  }
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-foreground mb-2">
                Notas (Optional)
              </label>
              <textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add any additional notes..."
                rows={3}
                className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {error && <div className="p-3 bg-destructive/10 text-destructive rounded-lg text-sm">{error}</div>}
            {success && <div className="p-3 bg-primary/10 text-primary rounded-lg text-sm">{success}</div>}

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="flex-1 py-2 px-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
              >
                Guardar asistencia
              </button>
              <Link
                href="/dashboard/clients"
                className="flex-1 py-2 px-4 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:opacity-80 transition-opacity text-center"
              >
                Regresar
              </Link>
            </div>
          </form>
        </div>

        <div className="mt-8">
          <Link href="/dashboard/attendance/history" className="text-primary font-medium hover:underline">
            Ver historial de asistencias →
          </Link>
        </div>
      </div>
    </div>
  )
}
