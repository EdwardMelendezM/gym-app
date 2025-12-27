"use client"

import Link from "next/link"
import {Client} from "@prisma/client"
import {useTransition} from "react";
import {deleteClient} from "@/features/clients/actions/delete-client-by-id";
import {useRouter} from "next/navigation";
import {alertService} from "@/lib/alert-service";
import {DollarSign, Pencil, Trash} from "lucide-react";

interface ClientScreenProps {
  data: Client[]
}

export default function ClientsScreen({data: clients}: ClientScreenProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition();

  const handleDelete = async (client: Client) => {
    if (isPending) {
      return;
    }

    const id = client.id;
    const action = "eliminar"
    const confirmed = await alertService.confirm({
      title: `¿${action.charAt(0).toUpperCase() + action.slice(1)} cliente?`,
      text: `Esta acción no se puede deshacer.`,
      icon: "question",
      confirmButtonText: `Sí, ${action} cliente`,
      cancelButtonText: `Cancelar`,
    })
    if (!confirmed) {
      return;
    }
    startTransition(async () => {
      const response = await deleteClient(id);
      if (!response) {
        console.error("[ERROR_REMOVE_CLIENT]");
        return;
      }
      alertService.toastSuccess(`Cliente ${client.name} eliminado`);
      router.refresh();
    })
  }

  const loading = false;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Clientes</h1>
            <p className="text-muted-foreground mt-2">Maneja tus clientes</p>
          </div>
          <Link
            href="/dashboard/clients/new"
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            + Cliente
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Cargando...</p>
          </div>
        ) : clients.length === 0 ? (
          <div className="bg-card border border-border rounded-lg p-12 text-center">
            <p className="text-muted-foreground mb-4">No hay clientes</p>
            <Link href="/(admin)/dashboard/clients/new" className="text-primary font-medium hover:underline">
              Agrega tu primer cliente
            </Link>
          </div>
        ) : (
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-secondary border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">#</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Nombre</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Correo</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Celular</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Registrado</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Acciones</th>
              </tr>
              </thead>
              <tbody className="divide-y divide-border">
              {clients.map((client, index) => (
                <tr key={client.id} className="hover:bg-secondary/50 transition-colors">
                  <td className="px-6 py-4 text-foreground">{index + 1}</td>
                  <td className="px-6 py-4">
                    <Link href={`/dashboard/clients/${client.id}`}
                          className="text-primary font-medium hover:underline">
                      {client.name}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-foreground">{client.email}</td>
                  <td className="px-6 py-4 text-foreground">{client.phone}</td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {new Date(client.registrationDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right space-x-2 flex gap-2">
                    <Link
                      href={`/dashboard/clients/${client.id}`}
                      className="text-primary text-sm font-medium hover:underline"
                    >
                      <Pencil className='w-4 h-4'/>
                    </Link>
                    <Link
                      href={`/dashboard/enrollments/new?clientId=${client.id}`}
                      className="text-primary text-sm font-medium hover:underline"
                    >
                      <DollarSign className='w-4 h-4'/>
                    </Link>
                    <button
                      onClick={() => handleDelete(client)}
                      className="text-destructive text-sm font-medium hover:underline"
                    >
                      <Trash className='w-4 h-4'/>
                    </button>
                  </td>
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
