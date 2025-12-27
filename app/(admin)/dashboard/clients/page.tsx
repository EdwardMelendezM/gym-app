import ClientsScreen from "@/features/clients/components/client-screen";
import {getClients} from "@/features/clients/actions/get-clients";

export default async function ClientsPage() {
  const data = await getClients();
  return <ClientsScreen data={data} />
}
