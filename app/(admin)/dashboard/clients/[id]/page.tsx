import {getClientById} from "@/features/clients/actions/get-client-by-id";
import {notFound} from "next/navigation";
import ClientDetailScreen from "@/features/clients/components/client-detail-screen";

interface ClientDetailPageProps {
  params: Promise<{
    id: string;
  }>
}

export default async function ClientDetailPage({params}: ClientDetailPageProps) {
  const {id} = await params
  const client = await getClientById(id);
  if (!client) {
    return notFound();
  }
  return <ClientDetailScreen client={client} />
}
