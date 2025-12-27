"use server";

import {prisma} from "@/lib/prisma";
import {Client} from "@prisma/client"

interface UpdateClientInput {
  name: string;
  email: string;
  phone: string;
}

export const updateClient = async (
  id: string,
  data: UpdateClientInput
): Promise<Client | null> => {
  try {
    return await prisma.client.update({
      where: { id },
      data,
    });
  } catch (error) {
    console.error("[UPDATE_CLIENT_ERROR]", error);
    return null;
  }
};
