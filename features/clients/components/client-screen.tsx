"use client"

import Link from "next/link"
import {Client} from "@prisma/client"
import {useTransition} from "react";
import {deleteClient} from "@/features/clients/actions/delete-client-by-id";
import {useRouter} from "next/navigation";

interface ClientScreenProps {
  data: Client[]
}

export default function ClientsScreen({data: clients}: ClientScreenProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition();

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this client?")) {
      if (isPending) {
        return;
      }
      startTransition(async () => {
        const response = await deleteClient(id);
        if (!response) {
          console.error("[ERROR_REMOVE_CLIENT]");
          return;
        }
        router.refresh();
      })
    }
  }

  const loading = false;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Clients</h1>
            <p className="text-muted-foreground mt-2">Manage your client database</p>
          </div>
          <Link
            href="/dashboard/clients/new"
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            + New Client
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading...</p>
          </div>
        ) : clients.length === 0 ? (
          <div className="bg-card border border-border rounded-lg p-12 text-center">
            <p className="text-muted-foreground mb-4">No clients yet</p>
            <Link href="/(admin)/dashboard/clients/new" className="text-primary font-medium hover:underline">
              Create your first client
            </Link>
          </div>
        ) : (
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-secondary border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Email</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Phone</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Registered</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Actions</th>
              </tr>
              </thead>
              <tbody className="divide-y divide-border">
              {clients.map((client) => (
                <tr key={client.id} className="hover:bg-secondary/50 transition-colors">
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
                  <td className="px-6 py-4 text-right space-x-2">
                    <Link
                      href={`/dashboard/clients/${client.id}`}
                      className="text-primary text-sm font-medium hover:underline"
                    >
                      View
                    </Link>
                    <Link
                      href={`/dashboard/enrollments/new?clientId=${client.id}`}
                      className="text-primary text-sm font-medium hover:underline"
                    >
                      Enroll
                    </Link>
                    <button
                      onClick={() => handleDelete(client.id)}
                      className="text-destructive text-sm font-medium hover:underline"
                    >
                      Delete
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
