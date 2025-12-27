import {EnrollmentForm} from "@/features/enrollments/components/enrollment-form"
import Link from "next/link"
import {getClients} from "@/features/clients/actions/get-clients";

export default async function NewEnrollmentPage() {
  const clients = await getClients()
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/dashboard/clients" className="text-primary font-medium hover:underline">
            ← Regresar a Clientes
          </Link>
        </div>

        <div className="bg-card border border-border rounded-lg p-8">
          <h1 className="text-2xl font-bold text-foreground mb-2">Agregar nueva suscripcion</h1>
          <p className="text-muted-foreground mb-6">Inscribir a un cliente en un curso</p>

          <EnrollmentForm clients={clients}/>
        </div>
      </div>
    </div>
  )
}
