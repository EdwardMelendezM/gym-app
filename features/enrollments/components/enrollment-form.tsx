"use client"

import React, {useTransition} from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {Client, EnrollmentStatus} from "@prisma/client";
import {addEnrollment} from "@/features/enrollments/actions/add-enrollment";

interface EnrollmentFormProps {
  clients: Client[]
}

export function EnrollmentForm({clients}:EnrollmentFormProps) {
  const [selectedClientId, setSelectedClientId] = useState("")
  const [course, setCourse] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [status, setStatus] = useState<EnrollmentStatus>("COMPLETED")
  const [amount, setAmount] = useState("")

  const [error, setError] = useState("");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (isPending) {
      return;
    }

    if (!selectedClientId || !course || !startDate || !endDate || !amount) {
      setError("Todos los campos marcados con * son obligatorios.")
      return
    }

    startTransition(async ()=> {
      const response = await addEnrollment({
        clientId: selectedClientId,
        course,
        startDate,
        endDate,
        status,
        amount: Number.parseFloat(amount),
        paymentStatus: "PAID",
        amountPaid: 0,
      })
      if (!response) {
        setError("Error al agregar la inscripcion")
        return;
      }

      router.push("/dashboard/clients")
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="client" className="block text-sm font-medium text-foreground mb-2">
          Seleccionar cliente *
        </label>
        <select
          id="client"
          value={selectedClientId}
          onChange={(e) => setSelectedClientId(e.target.value)}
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

      <div>
        <label htmlFor="course" className="block text-sm font-medium text-foreground mb-2">
          Nombre del curso *
        </label>
        <input
          id="course"
          type="text"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          placeholder="e.g., Advanced Python"
          className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="startDate" className="block text-sm font-medium text-foreground mb-2">
            Fecha inicio *
          </label>
          <input
            id="startDate"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div>
          <label htmlFor="endDate" className="block text-sm font-medium text-foreground mb-2">
            Fecha final *
          </label>
          <input
            id="endDate"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-foreground mb-2">
            Monto de inscripcion *
          </label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            step="0.01"
            min="0"
            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div>
          <label htmlFor="status" className="block text-sm font-medium text-foreground mb-2">
            Estatus
          </label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value as EnrollmentStatus)}
            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="ACTIVE">Active</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>
      </div>

      {error && <div className="p-3 bg-destructive/10 text-destructive rounded-lg text-sm">{error}</div>}

      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          className="flex-1 py-2 px-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
        >
          Agregar inscripcion
        </button>
        <Link
          href="/dashboard/clients"
          className="flex-1 py-2 px-4 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:opacity-80 transition-opacity text-center"
        >
          Cancelar
        </Link>
      </div>
    </form>
  )
}
