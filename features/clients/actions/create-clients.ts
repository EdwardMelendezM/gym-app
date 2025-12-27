"use server"

import {prisma} from "@/lib/prisma";
import {Client} from "@prisma/client"

interface CreateClientInput {
  name: string;
  email: string;
  phone: string;
  registrationDate: string;
}

export const createClient = async (
  data: CreateClientInput
): Promise<Client | null> => {
  try {
    return await prisma.client.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
      },
    });
  } catch (error) {
    console.error("[CREATE_CLIENT_ERROR]", error);
    return null;
  }
};
