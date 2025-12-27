"use client"
import React, {useTransition} from "react"

import {useState} from "react"
import Link from "next/link"
import {Client} from "@prisma/client"
import {useRouter} from "next/navigation";
import {updateClient} from "@/features/clients/actions/update-client";
import {alertService} from "@/lib/alert-service";

interface ClientDetailScreenProps {
  client: Client
}

export default function ClientDetailScreen({client}: ClientDetailScreenProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(client.name || "")
  const [email, setEmail] = useState(client.email || "")
  const [phone, setPhone] = useState(client.phone || "")
  const [error, setError] = useState("")

  const router = useRouter()
  const [isPending, startTransition] = useTransition();

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!name || !email || !phone) {
      setError("Todos los campos son requeridos")
      return
    }

    if (isPending) {
      return;
    }

    startTransition(async ()=>{
      const body = {
        name,
        email,
        phone,
      }
      const clientId = client.id;
      const response = await updateClient(clientId, body)
      if (!response) {
        setError("No se pudo guardar el cliente")
        return
      }
      alertService.toastSuccess(`Cliente ${client.name} actualizado`);
      setIsEditing(false)
      router.refresh();
    })
  }

  if (!client) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Cliente no encontrado</p>
          <Link href="/dashboard/clients" className="text-primary font-medium hover:underline">
            Regresar a Clientes
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/dashboard/clients" className="text-primary font-medium hover:underline">
            ← Regresar a Clientes
          </Link>
        </div>

        <div className="bg-card border border-border rounded-lg p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">{client.name}</h1>
              <p className="text-muted-foreground mt-1">
                Registered {new Date(client.registrationDate).toLocaleDateString()}
              </p>
            </div>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Editar
              </button>
            )}
          </div>

          {isEditing ? (
            <form onSubmit={handleUpdate} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Nombre completo
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Correo
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                  Celular
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {error && <div className="p-3 bg-destructive/10 text-destructive rounded-lg text-sm">{error}</div>}

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-2 px-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
                >
                  Guardar cambios
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 py-2 px-4 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:opacity-80 transition-opacity"
                >
                  Cancelar
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="border-b border-border pb-4">
                <p className="text-sm text-muted-foreground">Correo</p>
                <p className="text-foreground font-medium">{client.email}</p>
              </div>
              <div className="border-b border-border pb-4">
                <p className="text-sm text-muted-foreground">Celular</p>
                <p className="text-foreground font-medium">{client.phone}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Cliente ID</p>
                <p className="text-foreground font-mono text-sm">{client.id}</p>
              </div>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-border">
            <Link
              href={`/dashboard/enrollments/new?clientId=${client.id}`}
              className="inline-block px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              + Agregar Inscripción
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
