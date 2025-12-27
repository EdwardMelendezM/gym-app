import {prisma} from "@/lib/prisma";
import {Client} from "@prisma/client"

export const getClients = async (): Promise<Client[]> => {
  try {
    const clients = await prisma.client.findMany({
      orderBy: {
        createdAt: "desc",
      },
    })
    if (clients === undefined) {
      return []
    }
    return clients;
  } catch (e) {
    console.error("[ERROR_GET_CLIENTS]", e)
    return []
  }
}
