import {prisma} from "@/lib/prisma";
import {Client} from "@prisma/client"

export const getClientById = async (
  id: string
): Promise<Client | null> => {
  try {
    return await prisma.client.findUnique({
      where: { id },
    });
  } catch (error) {
    console.error("[GET_CLIENT_BY_ID_ERROR]", error);
    return null;
  }
};
