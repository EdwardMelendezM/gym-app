"use client"

import React, {useTransition} from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {createClient} from "@/features/clients/actions/create-clients";

export default function NewClientPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [error, setError] = useState("")

  const router = useRouter()
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!name || !email || !phone) {
      setError("Todos los campos marcados con * son obligatorios.")
      return
    }

    if(isPending) {
      return;
    }

    try {
      startTransition(async ()=>{
        const response = await createClient({
          name,
          email,
          phone,
          registrationDate: new Date().toISOString(),
        })
        if (!response) {
          setError("Error al agregar cliente")
          return;
        }
      })

      router.push("/dashboard/clients");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear el cliente.")
    }
  }

  return (
    <>
      <div className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <Link href="/dashboard/clients" className="text-primary font-medium hover:underline">
              ← Regresar a Clientes
            </Link>
          </div>

          <div className="bg-card border border-border rounded-lg p-8">
            <h1 className="text-2xl font-bold text-foreground mb-2">Agregar cliente</h1>
            <p className="text-muted-foreground mb-6">Agregar un nuevo cliente</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Nombre completo *
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Correo *
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                  Celular *
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {error && <div className="p-3 bg-destructive/10 text-destructive rounded-lg text-sm">{error}</div>}

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-2 px-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
                >
                  Agragar cliente
                </button>
                <Link
                  href="/dashboard/clients"
                  className="flex-1 py-2 px-4 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:opacity-80 transition-opacity text-center"
                >
                  Cancelar
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
